Base de données relationnelle

**Compétence(s) visée(s)**:

# Mettre en place une base de données relationnelle

Dans le cadre de la création du site web pour le restaurant "Quai des Antiques", j'ai mis en place une base de données relationnelle pour gérer les informations essentielles telles que les plats, les catégories, les promotions et les utilisateurs. J'ai choisi MySQL comme système de gestion de base de données (SGBD) en raison de sa robustesse, de sa popularité et de sa compatibilité avec divers langages de programmation.

Pour commencer, j'ai besoin de mettre en place les tables nécessaires dans la base de données.

J'ai donc téléchargé Laragon, un environnement de développement local qui facilite la gestion des bases de données MySQL.

Je crée rapidement ma base de donnée pour commecer.

![Création base de donnée](image-20.png)

## Étape 1 : Identifier les Entités Principales

La première chose à faire est de lire attentivement le CDC et de lister les grands "objets" ou "concepts" qui nécessiteront d'être stockés. Ce sont mes futures tables.

En lisant le document, on peut identifier les entités suivantes :

- Les Utilisateurs : Le CDC distingue clairement l'Administrateur et les Clients.
- Les Plats : Ils ont un titre, une description, un prix et appartiennent à une catégorie.
- Les Catégories de plats : Elles servent à organiser les plats (ex: Entrées, Desserts).
- Les Menus : Ils ont un titre, une description (liste de choix) et un prix.
- Les Images de la galerie : Chaque image a un titre et peut être gérée par l'administrateur.
- Les Réservations : Un client peut réserver une table pour une date, une heure et un nombre de couverts donnés.
- Les Horaires / Paramètres du restaurant : L'administrateur doit pouvoir définir les heures d'ouverture et la capacité maximale du restaurant.

## Étape 2 : Définir les Attributs et les Types de Données

Pour chaque entité identifiée, listez maintenant les informations (les "champs" ou "colonnes") qui la décrivent, en pensant au type de donnée le plus approprié (texte, nombre, date, etc.).

- Utilisateur (users)

  - id (Clé primaire, auto-incrémentée)
  - nom (Texte)
  - prenom (Texte)
  - email (Texte, unique)
  - mot_de_passe (Texte, à stocker de manière sécurisée/hachée)
  - role (Texte, ex: 'ROLE_ADMIN' ou 'ROLE_CLIENT')
  - convives_par_defaut (Nombre)
  - allergies_par_defaut (Texte, peut être nul)

- Réservation (reservations)

  - id (Clé primaire)
  - date (Date)
  - heure (Heure)
  - nombre_couverts (Nombre)
  - allergies (Texte, peut être nul)
  - user_id (Clé étrangère vers users.id)

- Catégorie (categories)

  - id (Clé primaire)
  - titre (Texte)

- Plat (dishes)

  - id (Clé primaire)
  - titre (Texte)
  - description (Texte long)
  - prix (Nombre décimal)
  - categorie_id (Clé étrangère vers categories.id)

- Menu (menus)

  - id (Clé primaire)
  - titre (Texte)
  - description (Texte, pour la "liste des choix")
  - prix (Nombre décimal)

- ImageGalerie (gallery_images)

  - id (Clé primaire)
  - titre (Texte)
  - nom_fichier (Texte, pour stocker le chemin de l'image)

- ParamètresRestaurant (restaurant_settings)

  - id (Clé primaire, il n'y aura qu'une seule ligne dans cette table)
  - capacite_max (Nombre)
  - heure_ouverture_midi (Heure)
  - heure_fermeture_midi (Heure)
  - heure_ouverture_soir (Heure)
  - heure_fermeture_soir (Heure)

## Étape 3 : Établir les Relations entre les Entités

Un Utilisateur peut faire plusieurs Réservations.

    Relation Un-à-Plusieurs (One-to-Many).

On ajoute une clé étrangère user_id dans la table reservations qui pointe vers l'id de la table users.

Une Catégorie peut contenir plusieurs Plats, mais un plat peut aussi appartenir à plusieurs Catégories.

    Relation Plusieurs-à-Plusieurs (Many-to-Many).

Pour gérer cette relation, nous allons créer une table intermédiaire appelée category_dish qui contiendra les clés étrangères des deux tables.

Table category_dish :

> - id (Clé primaire)
> - category_id (Clé étrangère vers categories.id)
> - dish_id (Clé étrangère vers dishes.id)

J'ai donc effectué un diagramme représentant les relations entre ces entités.
![Database diagram](diagram-export-04-09-2025-05_49_38.png)

Pour l'instant, j'ai mis en français les noms des attributs pour être rapide, mais je prévois de les traduire en anglais dans les requêtes SQL.

Je crée ensuite mon dossier backend, puis le dossier sql pour y ajouter le fichier de création de la base de données.

Pour la requête, pour être rapide, j'ai préparé un script SQL, il suffisait juste de recopier le modèle.

Puis une fois prêt, je colle la requête depuis le fichier vers HeidiSQL, et j'exécute.

Voilà, la base de données est prête et opérationnelle.
![Tables Base de données](image-21.png)
