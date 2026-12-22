export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Méthode non autorisée." });
  }

  const username = String(req.query?.username || "").trim();
  if (!username || username.length > 30) {
    return res.status(400).json({ error: "Entre un pseudo Wolvesville valide (1 à 30 caractères)." });
  }

  const apiKey = process.env.WOLVESVILLE_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "La clé API Wolvesville n’est pas configurée sur Vercel. Ajoute WOLVESVILLE_API_KEY dans les variables d’environnement, puis redéploie."
    });
  }

  const url = new URL("https://api.wolvesville.com/players/search");
  url.searchParams.set("username", username);

  try {
    const upstream = await fetch(url, {
      method: "GET",
      headers: {
        "Authorization": `Bot ${apiKey}`,
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      signal: AbortSignal.timeout(9000)
    });

    if (upstream.status === 404) {
      return res.status(404).json({ error: `Aucun joueur trouvé avec le pseudo exact « ${username} ».` });
    }

    if (upstream.status === 401 || upstream.status === 403) {
      return res.status(502).json({ error: "Wolvesville refuse la clé API. Vérifie la variable WOLVESVILLE_API_KEY sur Vercel." });
    }

    if (upstream.status === 429) {
      return res.status(429).json({ error: "Trop de recherches en peu de temps. Attends un peu avant de réessayer." });
    }

    if (!upstream.ok) {
      return res.status(502).json({ error: `L’API Wolvesville a renvoyé une erreur (${upstream.status}). Réessaie plus tard.` });
    }

    const profile = await upstream.json();
    if (!profile || typeof profile !== "object" || !profile.username) {
      return res.status(502).json({ error: "La réponse de Wolvesville ne contient pas de profil joueur valide." });
    }

    return res.status(200).json({ profile });
  } catch (error) {
    console.error("[Wolvesville API]", error?.name || "Error", error?.message || "Erreur inconnue");
    const timeout = error?.name === "TimeoutError" || error?.name === "AbortError";
    return res.status(502).json({
      error: timeout
        ? "L’API Wolvesville met trop de temps à répondre. Réessaie dans un instant."
        : "Impossible de joindre l’API Wolvesville. Vérifie ta connexion puis réessaie."
    });
  }
}
