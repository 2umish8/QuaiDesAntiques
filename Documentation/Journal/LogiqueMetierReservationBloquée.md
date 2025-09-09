# Implémentation de la logique de réservation qui refuse un client si le nombre maximum de convives est atteint pour un service.

## **Compétence visée:** Développer des composants métier côté serveur

### Objectif : Implémenter la logique de réservation

L'objectif est de créer un composant sur le serveur qui, avant d'enregistrer une nouvelle réservation, vérifie que l'ajout des nouveaux convives ne dépasse pas la capacité maximale du restaurant pour le service concerné (midi ou soir)

---

## Étape 1 : Création de la Route d'API

La première étape est de définir le "point d'entrée" sur le serveur. C'est une route d'API que le formulaire de réservation (côté client) va appeler pour soumettre une nouvelle demande de réservation. Cette route sera chargée de recevoir les données et de lancer le processus de validation.

- **Action à décrire :** Mettre en place une route, par exemple `POST /api/reservations`, dans votre framework backend (Express, Symfony, Laravel, etc.). Cette route sera liée à une fonction spécifique dans un "contrôleur".
- **📸 Image à prendre :** Une capture d'écran du fichier de code où la route est définie (par exemple, votre fichier `routes/api.js` ou `ReservationController.php`).

---

## Étape 2 : Le Composant Métier (Le Cœur de la Logique)

C'est l'étape la plus importante pour cette compétence. Au lieu de mettre toute la logique dans le contrôleur, on la délègue à un **composant métier** dédié (aussi appelé "couche de service" ou "service layer"). C'est une bonne pratique qui rend le code plus propre, plus testable et plus facile à maintenir.

- **Action à décrire :**
  1.  Créer une classe ou un fichier dédié (ex: `ReservationService.js` ou `ReservationManager.php`).
  2.  Développer une fonction principale, par exemple `isBookingPossible(date, heure, nombreNouveauxConvives)`.
  3.  À l'intérieur de cette fonction, implémenter la logique :
      - [cite_start]Récupérer les heures de début et de fin du service (midi/soir) et la capacité maximale du restaurant depuis la base de données (`restaurant_settings`)[cite: 25, 28].
      - Déterminer si l'heure de la réservation demandée correspond au service du midi ou du soir.
      - Calculer le nombre total de convives déjà prévus pour ce service à cette date.
      - Effectuer la vérification cruciale : `(convives_deja_presents + nombreNouveauxConvives) <= capacite_maximale`.
      - Retourner `true` si la réservation est possible, `false` sinon.
- **📸 Image à prendre :** Une capture d'écran de cette fonction `isBookingPossible`. **C'est la capture la plus importante**, car elle montre le cœur de votre logique métier. Mettez en évidence la ligne de calcul.

---

## Étape 3 : La Requête de Vérification en Base de Données

Le composant métier a besoin de connaître le nombre de places déjà réservées. Pour cela, il doit interroger la base de données avec une requête SQL précise et performante.

- **Action à décrire :** Écrire la requête SQL qui fait la somme (`SUM`) du `nombre_couverts` de la table `reservations` en filtrant par la bonne date et la bonne tranche horaire (ex: `WHERE date_reservation = '2025-10-15' AND heure_reservation BETWEEN '12:00:00' AND '14:00:00'`).
- **📸 Image à prendre :** Une capture de la requête SQL elle-même, soit dans votre code (dans un "Repository" ou un "DAO"), soit exécutée dans un outil de gestion de base de données (comme DBeaver, DataGrip ou phpMyAdmin) avec un résultat d'exemple.

---

## Étape 4 : L'Orchestration par le Contrôleur

Maintenant, il faut connecter les pièces. Le contrôleur (de l'étape 1) va utiliser le service (de l'étape 2) pour prendre une décision.

- **Action à décrire :** Dans la fonction du contrôleur qui gère la route `POST /api/reservations`, vous devez :
  1.  Récupérer et valider les données envoyées par le client.
  2.  Appeler la fonction `isBookingPossible()` de votre composant métier.
  3.  Si la fonction retourne `true`, alors vous procédez à l'enregistrement de la réservation en base de données et renvoyez une réponse de succès (ex: code HTTP 201).
  4.  Si elle retourne `false`, vous n'enregistrez rien et renvoyez une réponse d'erreur claire (ex: code HTTP 409 - Conflict) avec un message explicite.
- **📸 Image à prendre :** Une capture du code du contrôleur montrant l'appel au service et la structure conditionnelle `if/else` qui gère la réponse.

---

## Étape 5 : Le Retour d'Information à l'Utilisateur

Enfin, il faut montrer le résultat de toute cette logique côté serveur à l'utilisateur final.

- **Action à décrire :** Expliquer comment le frontend (votre application JavaScript) gère la réponse de l'API. [cite_start]Il doit afficher un message d'erreur clair et non bloquant si la réservation est refusée, conformément à la demande de "savoir si des places sont disponibles sans rechargement de la page"[cite: 61].
- **📸 Images à prendre (2 captures) :**
  1.  Une capture du formulaire de réservation sur le site web, avant la soumission.
  2.  Une capture du **message d'erreur** qui s'affiche proprement sur la même page après avoir tenté de réserver dans un créneau complet. Par exemple : "Désolé, la capacité maximale est atteinte pour ce service. Veuillez choisir un autre horaire."

# JOURNAL

Avant tout, je me positionne sur la branche de fonctionnalité `feature/reservation_confirmation`, qui sera une branche depuis `development`.

Pour commencer, il faut que j'installe express qui sera le framework web que j'utiliserai pour créer l'API.

Je crée mon dossier backend et j'initialise un projet Node.js avec `npm init -y`. Ensuite, j'installe express avec `npm install express`.
Je fais ensuite un fichier `server.js` dans lequel je configure mon serveur Express, avec un test rapide pour vérifier que tout fonctionne.

![Test rapide de server en place](image-22.png)

Je crée ensuite le dossier `routes` et `controllers` pour organiser mon code.
Puis, je crée un fichier `reservationController.js` dans le dossier `controllers` pour gérer la logique métier liée aux réservations.

J’ai créé un contrôleur dédié à la gestion des réservations. Cela permet de séparer la logique métier de la définition des routes, ce qui rend le code plus clair et maintenable.
Pour l'instant, j'ai surtout besoin que les choses fonctionnent. Je me contente donc d'un contrôleur très simple qui se limite à recevoir les données de réservation et à les renvoyer dans la réponse.
![Controleur simple](image-23.png)

Puis, j'ai créé un fichier de routes qui centralise les points d’entrée de l’API pour les réservations. Cela permet de gérer facilement les URL et de déléguer la logique au contrôleur.

![Route simple](image-24.png)
Bien que très simple, c'est clairement pour m'assurer que tout fonctionne, même si généralement il y a rarement des cas d'erreur à gérer à ce stade. (Rappel, le "/" correspond à la route de base pour les réservations pour ce test)

Je teste ensuite la création d'une réservation en envoyant une requête POST à l'API via Postman.
![Requête POST dans Postman](image-25.png)

## Logique métier

A présent que mon serveur fonctionne et que le setup est prêt, je peux commencer à implémenter la logique métier pour gérer les réservations.

Mais d'abord comment faire. Le cahier des charges demande que je vérifie la disponibilité des créneaux par service avant de valider une réservation.

La manière logique aurait été ici de vérifier simplement si le nombre total de participants était égale ou inférieure à la limite.

Sauf que cela compterait les chaises, et non les tables. Et personne n'a envie de se retrouver à manger avec des inconnus.

Sauf que ça serait le cas si je ne prends pas en compte la configuration des tables, étant donné que, un restaurant avec une capacité de 300 personnes n'a clairement pas 300 tables, mais 300 chaises.

Un restaurant pourrait avoir 50 tables de 5 personnes, 10 tables de 2 personnes et 5 tables de 6 personnes. Cela signifie qu'il peut accueillir un maximum de 50 * 5 + 10 *2 + 5 \* 6 = 300 personnes, mais pas 300 tables.

Il faut donc que je prenne en compte la configuration des tables pour vérifier la disponibilité des créneaux.

Mais pour accueillir cette logique, je dois mettre à jour mon modèle de données pour inclure la configuration des tables. Cela signifie que je dois stocker le nombre de tables de chaque taille dans ma base de données et les utiliser lors de la vérification de la disponibilité des créneaux.

**L'idée:**

Dans la table `restaurant_settings` ou une table dédiée (tables), stocker le nombre de tables par type :

`tables_of_2` = 20

`tables_of_4` = 15

`tables_of_6` = 5

`special_tables` = 2

**Dans la logique métier :**
On détermine le type de table idéal selon `number_of_guests`.

On regarde si une table de ce type est dispo pour le service demandé.
Si non, on tente le type supérieur.
Si aucun type supérieur n’est dispo → refus.

## Itération sur l'implémentation et scalabilité

Une priorité qui me tient à coeur dans les projets, c'est la capacité à faire évoluer l'application facilement. Pour cela, il est essentiel de bien structurer le code dès le départ.

Un des principes du SOLID est:

> _"Software entities (classes, modules, functions, etc.) should be open for extension, but closed for modification"_
> Le fameux open/closed principle.(OCP)

Cela signifie que je dois pouvoir ajouter de nouvelles fonctionnalités sans avoir à modifier le code existant.

Au départ, mon idée était:

```sql
CREATE TABLE IF NOT EXISTS tables (
    id INT PRIMARY KEY,
    table_of_2 VARCHAR(50),
    table_of_4 VARCHAR(50),
    table_of_6 VARCHAR(50),
    special_tables VARCHAR(50)
);
```

Ce qui crée une table `tables` avec les colonnes `id`, `table_of_2`, `table_of_4`, `table_of_6` et `special_tables`. Conçu pour me permettre de stocker le nombre de tables de chaque type dans ma base de données et de les utiliser lors de la vérification de la disponibilité des créneaux.

Sauf que rapidement, je me suis rendu compte que cette approche avait ses limites. Par exemple, si je voulais ajouter un nouveau type de table, je devais modifier la structure de la table, ce qui allait à l'encontre du principe OCP.

Donc, j'ai décidé de repenser ma stratégie. Au lieu de créer une table avec des colonnes pour chaque type de table, j'ai opté pour une approche plus flexible en utilisant une table libre, qui crée vraiment une table à proprement parler.

```sql
CREATE TABLE IF NOT EXISTS tables (
    id INT PRIMARY KEY,
    restaurant_id INT,
    type VARCHAR(50), -- "2", "4", "6", "special"
    capacity INT,
    quantity INT,
    FOREIGN KEY (restaurant_id) REFERENCES restaurant_settings(id)
);
```

De cette manière, je peux facilement ajouter de nouveaux types de tables en insérant simplement de nouvelles lignes dans la table `tables`, sans avoir à modifier la structure de la base de données. Cela respecte le principe OCP et rend mon application plus évolutive.

### Scalabilité DB

Partant du principe qu'il n'y a normalement qu'un seul restaurant, j'avais construit la base de donnée sans lier les uns aux autres. Avec des tables comme "images_galery" séparé puisqu'il n'y a qu'un seul restaurant, cela ne posait pas de problème. Cependant, si je devais un jour gérer plusieurs restaurants, cette approche deviendrait rapidement ingérable.

Pour améliorer la scalabilité de ma base de données, je devrais envisager de lier les tables entre elles en utilisant des clés étrangères, de cette manière, chaque restaurant de la même chaîne pourrait partager des données tout en maintenant une séparation logique.

Donc, chaque restaurant aura un paramétrage spécifique qui lui est propre, ce qui facilitera la gestion des données et des configurations à l'avenir. Et vu que la majorité des restaurants proposent les mêmes plats, même images, j'ai donc une groupe de liaisons qui gère la configuration restaurant.

Ceci dit, les reservations qui étaient de base séparés, étant une logique séparée, ont du être lié au restaurant, ce qui signifie que chaque réservation doit maintenant inclure une référence au restaurant auquel elle appartient.

Je passe donc de restaurant_settings à simplement restaurant, pour refléter cette nouvelle structure. Un restaurant a des paramètres, mais a aussi des réservations, des tables.

Sauf qu'un restaurant spécifique, pour des raisons diverses peut proposer un plat que d'autres ne proposent pas. Cela signifie que la gestion des plats doit également tenir compte de cette spécificité. Donc, au final, tout sera relié au restaurant.

Et c'est pareil pour les menus. Un vrai casse tête.

J’ai choisi de relier directement les menus au restaurant pour simplifier les requêtes et permettre de gérer des menus indépendamment des plats. Même si on pourrait déduire cette relation via les plats, cette approche réduit la complexité et améliore la performance.

![Diagramme final](image-26.png)

La base de donnée est pour l'instant existante mais sans forcément être utilisé, il je suis donc libre de le "drop" pour repartir sur une nouvelle structure plus propre.

## Mise en œuvre

La logique à implémenter est la suivante:
Si guests <= 2 → table de 2
Si guests <= 4 → table de 4
Si guests <= 6 → table de 6
Si guests > 6 → table spéciale

Puis, si le nombre de tables disponibles est insuffisant, mettre sur la table supérieure, et si celle-ci est également pleine, dans ce cadre là refuser.

Je commence par simplement tester si la logique des tables fonctionne:

![Logique table disponible](image-27.png)

Il faut noter qu'à chaque point stable du developpement, je fais les commits sur la branche de fonctionnalité correspondante, ici `feature/reservation_confirmation`.

### Setup environnement

Pour commencer, bien que je sois seul, il est utile de mettre en place un environnement de développement propre. Cela inclut la création d'une base de données locale pour tester les fonctionnalités. 

La table est déjà créée, il ne reste plus qu'à insérer des données de test. Je vais créer un script SQL pour peupler la base de données avec des données fictives.

Pour cela, je pourrais me contenter de simplement utiliser un autre fichier .sql en écrivant la commande d'insertion pour chaque table avec des données fictives manuellement, mais cela serait fastidieux et peu pratique. Je vais donc automatiser ce processus en utilisant un script pour générer les commandes d'insertion.

Pour commencer j'installe Prisma (ORM) pour interagir avec la base de données.

```bash
npm prisma --save-dev
npm install @prisma/client
npx prisma init
```
Ayant déjà une base de données existante, je vais utiliser la commande `prisma db pull` pour générer le schéma Prisma à partir de ma base de données existante.

```bash
npx prisma db pull
```

Ensuite, une fois le schema fait dans `prisma/schema.prisma`, je peux générer le client Prisma avec:

```bash
npx prisma generate
```

Je mets ensuite en place la base de données locale en utilisant MySQL, parametré dans le fichier `.env` du backend, où j'ai précisé à Prisma comment se connecter à la base de données.

![Infos connexion DB Prisma](image-30.png)

Ce qui me permet ensuite de faire un `npx prisma db push` pour créer les tables dans la base de données locale.

![Tables créées](image-31.png)

Après cela, je fais un `npx prisma studio` pour ouvrir une interface graphique dédiée à Prisma qui me permet de visualiser et de manipuler les données dans la base de données.

Finalement, je crée un script `seed.js` pour insérer des données fictives dans la base de données.

Mais avant, j'installe `faker` pour générer des données aléatoires.

```bash
npm install @faker-js/faker
```

Bien que je pouvais me reférer à la documentation de Faker pour génerer les données, j'ai simplement demandé à l'IA de m'écrire un script de seed.

Je m'autorise à faire cela, étant donné qu'ici, ce ne sont que des données fictives, et que l'IA m'aide à gagner du temps sur une tâche répétitive et peu valorisante.

Effectivement, j'aurais pu directement demander à l'IA de me générer les données SQL directement, mais je préfère garder mon workflow habituel, et simplement l'utiliser pour m'aider à écrire ce qui est redondant.

J'ai donc fait un script `seed.js` qui utilise Prisma pour insérer des données fictives dans la base de données.

Une fois la base de données peuplée, je peux commencer à implémenter la logique métier pour gérer les réservations.

