# Wolvesville Tracker

Site communautaire indépendant permettant de rechercher un profil public Wolvesville.

## Déploiement Vercel
1. Importer ce dossier dans Vercel.
2. Ajouter la variable d’environnement `WOLVESVILLE_API_KEY` (ne jamais la placer dans le HTML).
3. Activer au minimum l’environnement Production, puis redéployer.
4. Tester une recherche avec plusieurs profils publics et vérifier les valeurs affichées dans le jeu.

## Données affichées
Le site utilise uniquement les champs déjà lus dans la réponse `GET /players/search` : profil, niveau, statut, dates, avatar, statistiques de jeu, compteurs de roses, classement et favoris lorsqu’ils sont présents. Les valeurs privées ou absentes ne sont pas remplacées par des estimations. Aucun endpoint supplémentaire n’est supposé accessible.

## Avant le lancement public
- Compléter les coordonnées de contact dans la section Mentions légales.
- Vérifier les informations légales de l’hébergeur et les conditions applicables.
- Acheter/configurer le nom de domaine, puis ajouter les métadonnées SEO propres au domaine.
- Faire un test fonctionnel de l’API sur Vercel.

Projet personnel de Yohan ALVES. Non affilié à Wolvesville.
