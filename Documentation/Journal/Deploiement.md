
J'installe aussi docker pour gérer facilement les conteneurs, notamment pour la base de données.
![installation docker](image-28.png)

Pour cela, je dois mettre à jour WSL, car Docker Desktop nécessite une version récente de WSL pour fonctionner correctement. Je m'assure que WSL est à jour en suivant les instructions officielles de Microsoft.
![WSL update](image-29.png)

Ensuite, après avoir mis en place docker avec docker init, qui s'est occupé de créer un fichier `docker-compose.yml`, je peux lancer un conteneur MySQL avec la commande `docker compose up --build`.