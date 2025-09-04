# Page dynamique

**Mission:** Passage d’un onglet à un autre et affichage des infos en “popin” sans changer de page

## Décrivez les tâches ou opérations que vous avez effectuées, et dans quelles conditions

J'ai déjà en place le HTML et le CSS, il faut maintenant m'attaquer au JavaScript pour gérer les interactions et les changements d'onglets.

Mon objectif: Gérer les événements de clic sur les onglets pour afficher le contenu correspondant sans recharger la page.

Pour cela, il faut que je puisse les récupérer et les manipuler avec JavaScript, il faut donc que je puisse sélectionner les éléments du DOM correspondants et y attacher des gestionnaires d'événements.

Pour cela, il faut que mes éléments html en plus d'avoir class aient aussi une "id" unique.

Mais vu que j'aime le principe YAGNI (You Aren't Gonna Need It), je vais éviter d'ajouter des identifiants inutiles et les ajouter uniquement si cela s'avère nécessaire lors du développement.

Bon, déjà, ayant accès au Javascript, on a donc accès au DOM.

Cela veut dire qu'on peut créer des éléments HTML dynamiquement, les modifier ou les supprimer en fonction des interactions de l'utilisateur.

Mais même pour nous développeur, on va pouvoir manipuler le DOM pour ajouter, supprimer ou modifier des éléments en fonction des besoins de l'application.

Pour l'instant, le HTML est statique et très lourd avec beaucoup de contenu en dur:
![alt text](image-13.png)

J'ai volontairement réduit les balises pour le screen.
Mais sinon on a ça pour tous les plats existants.

![alt text](image-14.png)

Les créer dynamiquement avec JavaScript va être un vrai plus pour la performance et la maintenabilité de l'application.

Mais vu que dans tous les cas on va créer des éléments dynamiquement, il est judicieux de le faire aussi pour les onglets. En faisant ça, on pourra les générer en fonction des données disponibles et éviter d'avoir un code HTML trop lourd et difficile à maintenir, de cette manière, si le chef de restaurant souhaite ajouter une nouvelle catégorie de plats, il suffira d'ajouter les données correspondantes et les onglets seront mis à jour automatiquement.

### Dynamiser la création des éléments

On commence avec la création dynamique des onglets. Pour cela, on va utiliser JavaScript pour générer les éléments HTML en fonction des données disponibles.

Je crée le fichier ../js/menu-tabs.js, puis je l'ajoute à mon fichier HTML.

Je passe de:

[Image](image-15.png)

```html
<nav class="menu-tabs" aria-label="Menu du restaurant" role="tablist">
  <button type="button" role="tab" aria-selected="true">Plats</button>
  <button type="button" role="tab" aria-selected="false">Entrées</button>
  <button type="button" role="tab" aria-selected="false">Végétarien</button>
  <button type="button" role="tab" aria-selected="false">Plat du jour</button>
  <button type="button" role="tab" aria-selected="false">Promotions</button>
  <button type="button" role="tab" aria-selected="false">Menu Enfants</button>
  <button type="button" role="tab" aria-selected="false">Desserts</button>
  <button type="button" role="tab" aria-selected="false">Vins</button>
  <button type="button" role="tab" aria-selected="false">Cocktails</button>
  <button type="button" role="tab" aria-selected="false">
    Boissons chaudes
  </button>
  <button type="button" role="tab" aria-selected="false">Sans Alcool</button>
</nav>
```

à:
[Image](image-16.png)

```html
<nav
  id="menuTabs"
  class="menu-tabs"
  aria-label="Menu du restaurant"
  role="tablist"
  data-categories='[
  "Plats",
  "Entrées",
  "Végétarien",
  "Plat du jour",
  "Promotions",
  "Menu Enfants",
  "Desserts",
  "Vins",
  "Cocktails",
  "Boissons chaudes",
  "Sans Alcool",
  ]'
>
  <!-- Les onglets sont générés dynamiquement par ../js/menu-tabs.js -->
</nav>
```

Pour l'instant, je fais ainsi, plus tard c'est une base de données qui alimentera les onglets et les plats de manière dynamique.

Après avoir posé le diagnostic (HTML lourd, répétitif, et peu maintenable), je me suis lancé dans une petite expérience pratique pour rendre la page dynamique et plus propre.

Étapes que j'ai suivies (avec mes observations)

- 1. Extraire les données des articles

  - J'ai commencé par lister chaque plat présent dans la page et à en faire une petite représentation structurée (id, titre, description, prix, chemin image, alt, catégorie).
  - Raison : séparer les données de la vue facilite la maintenance et prépare une migration future vers une API ou une base de données.

- 2. Créer un fichier JSON externe

  - J'ai placé ces objets dans `data/menu.json`. C'est un format simple, lisible, et facilement éditable par n'importe qui (même sans toucher le HTML).
  - Observation : éditer un JSON est beaucoup moins risqué que modifier directement des blocs HTML répétitifs.

- 3. Nettoyer le HTML

  - Plutôt que de garder les 9 `<article>` en dur, j'ai remplacé leur section par un `main` vide :
    - `<main id="plates" data-src="../data/menu.json"></main>`
  - J'ai aussi ajouté le script qui va se charger de récupérer et afficher ces données (`js/menu-items.js`).
  - Résultat : le HTML devient plus lisible et plus court, il contient désormais la structure et les points d'extension (attributs `data-*`).

- 4. Dynamiser les onglets

  - J'ai généré les onglets via `js/menu-tabs.js` en lisant un attribut `data-categories` dans le `nav`.
  - Ce script crée des boutons accessibles (`role="tab"`, `aria-selected`) et gère la navigation clavier (← → Home End + Enter/Espace).
  - Il émet un événement `menu:tabchange` à chaque sélection d'onglet, ce qui permet de découpler complètement l'UI des données.

- 5. Générer les articles côté client
  - `js/menu-items.js` récupère `data/menu.json`, crée les éléments avec `DocumentFragment` (pour limiter les reflows) et injecte des `article.menu-item` propres dans le DOM.
  - Chaque article possède `data-category` afin d'être filtrable facilement.
  - Le script émet `menu:itemsready` quand le rendu est terminé et affiche un message d'erreur simple si le fetch échoue.

Décisions pratiques et pourquoi

- Format JSON externe : parce que c'est le plus simple pour éditer hors code et pour une future API.
- DocumentFragment pour le rendu : réduit les pertes de performance et garde le DOM propre.
- Événements personnalisés (`menu:tabchange`, `menu:itemsready`) : favorisent le découplage entre l'UI (onglets) et les données (articles). C'est plus modulaire et testable.

Accessibilité et ergonomie

- Les onglets sont navigables au clavier et ont des attributs ARIA essentiels.
- Lors du filtrage, les articles masqués utilisent `hidden` et `aria-hidden` pour que les technologies d'assistance sachent qu'ils ne sont pas visibles.
- Les images conservent l'attribut `alt` et `loading="lazy"` pour améliorer la performance.

Tests rapides que j'ai réalisés

- Ouvrir la page `html/menu.html` et vérifier que :
  - Les onglets sont créés et navigables au clavier.
  - Les articles apparaissent après chargement du JSON.
  - Le filtrage via clic sur un onglet cache/affiche correctement les articles (vérifié en console et visuellement).

Remarques personnelles (apprentissage)

J'ai trouvé l'exercice très intéressant car il montre comment, avec peu de code, on peut transformer une page statique en un composant plus modulaire et maintenable. La séparation données/vue est une approche qui paye vite : la première fois qu'on change un titre ou un prix, on gagne du temps.

Concrètement, la prochaine fois que le chef me demandera d'ajouter une catégorie ou 10 plats, je modifierai `data/menu.json` et tout le reste fonctionnera automatiquement.

## Améliorations implémentées — passage à un menu robuste

Après cette première implémentation fonctionnelle, j'ai décidé d'aller plus loin et d'implémenter les améliorations que j'avais notées.

### Gestion d'erreur des images avec placeholder

J'ai ajouté une gestion robuste des images manquantes :

- Si une image locale échoue, le système essaie d'abord un placeholder local (`../images/placeholder.jpg`)
- Si même le placeholder local échoue, il utilise une image aléatoire de Lorem Picsum
- Cela évite les images cassées et garantit un rendu visuel cohérent

```javascript
img.onerror = function () {
  if (this.src.includes("placeholder.jpg")) {
    this.src =
      "https://picsum.photos/400/300?random=" +
      Math.floor(Math.random() * 1000);
  } else if (!this.src.includes("picsum.photos")) {
    this.src = "../images/placeholder.jpg";
  }
};
```

### Formatage des prix avec Intl.NumberFormat

J'ai remplacé le formatage manuel par l'API standard `Intl.NumberFormat` :

- Gestion automatique de la locale française (virgule décimale, espace insécable)
- Format monétaire standard avec le symbole €
- Plus robuste et internationalisable

```javascript
dataEl.textContent =
  item.price != null
    ? new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
      }).format(item.price)
    : "";
```

### Modification du comportement de filtrage

J'ai ajusté la logique de filtrage pour que chaque onglet n'affiche que ses propres items :

- "Plats" n'affiche maintenant que les items de catégorie "Plats"
- Chaque catégorie fonctionne de manière cohérente
- Plus intuitif pour l'utilisateur final

### Enrichissement du contenu avec Lorem Picsum

J'ai considérablement enrichi le fichier `data/menu.json` :

- **37 items** au total contre 9 initialement
- Couverture complète de toutes les catégories (Entrées, Plats, Végétarien, Plat du jour, Menu Enfants, Desserts, Vins, Cocktails, Boissons chaudes, Sans Alcool, Promotions, Nouveautés)
- Images via Lorem Picsum pour avoir un contenu visuel immédiat
- Descriptions variées et réalistes

### Tests de fonctionnement

J'ai testé le rendu en ouvrant la page dans le navigateur et vérifié :

- **Le chargement** : tous les 37 items se chargent correctement depuis le JSON
- **Le filtrage** : chaque onglet n'affiche que ses items correspondants
- **Les images** : les images Lorem Picsum se chargent sans problème
- **Le formatage des prix** : affichage correct en euros avec la locale française
- **L'accessibilité** : navigation clavier toujours fonctionnelle

### Observations sur la performance

Avec 37 items, le rendu reste très fluide grâce au `DocumentFragment`. Le fetch du JSON est quasi instantané (35Ko environ). Les images Lorem Picsum se chargent progressivement grâce au `loading="lazy"`.

La différence avec l'HTML statique initial est frappante : on passe d'un HTML de plusieurs centaines de lignes répétitives à une structure propre de quelques lignes, avec toute la logique externalisée.

### Prochaines étapes envisagées

Cette base solide permettrait facilement :

- L'intégration d'une vraie API restaurant
- L'ajout d'un système de recherche textuelle
- La mise en place d'un panier de commande
- Des animations CSS pour les transitions entre onglets

L'architecture modulaire (événements personnalisés, séparation stricte des responsabilités) facilite grandement ces évolutions futures.

## Entrée finale — Version finale

Date : 2025-09-04

Je clôture ici ce journal de la page dynamique : la fonctionnalité est implémentée et testée en local.

Résumé rapide des éléments livrés :

- Génération dynamique des onglets (`js/menu-tabs.js`) à partir de `nav[data-categories]`.
- Chargement externe des plats via `data/menu.json` (maintenable, 37 items pour tests).
- Rendu dynamique des articles (`js/menu-items.js`) avec `DocumentFragment`.
- Filtrage par catégorie opérationnel : chaque onglet n'affiche que ses items.
- Gestion d'erreur d'images (placeholder local puis Lorem Picsum) et `loading="lazy"`.
- Prix formatés avec `Intl.NumberFormat('fr-FR', { currency: 'EUR' })`.
- Accessibilité : roles/ARIA et navigation clavier pour les onglets.
- Documentation mise à jour et solution CORS ajoutée (serveur HTTP local).

Comment lancer et vérifier rapidement :

1. Depuis le dossier racine du projet, démarrer un serveur local :

```powershell
cd "d:\Projets\projet-web\QuaiDesAntiques"
python -m http.server 8000
```

2. Ouvrir dans le navigateur : `http://localhost:8000/html/menu.html`
3. Vérifier : les onglets s'affichent, les images se chargent, le filtrage fonctionne et les prix sont correctement formatés.

Remarques finales :

- Le code est volontairement simple et modulaire pour permettre une future intégration à une API.
- Si vous voulez, je peux préparer un petit README dans le dossier `data/` expliquant le format JSON des items.

Fin de l'entrée — page dynamique prête.

## Problème CORS et solution de développement

### Le problème rencontré

Lors du test en ouvrant directement le fichier `menu.html` dans le navigateur (protocole `file://`), j'ai rencontré une erreur CORS :

```
Access to fetch at 'file:///D:/Projets/projet-web/QuaiDesAntiques/data/menu.json'
from origin 'null' has been blocked by CORS policy
```

**Explication** : Les navigateurs modernes bloquent les requêtes `fetch()` vers des fichiers locaux par sécurité. Le protocole `file://` ne permet pas les requêtes vers d'autres fichiers, même dans le même dossier.

### Solutions de développement

Pour résoudre ce problème pendant le développement, plusieurs options s'offrent à nous :

#### Option 1 : Serveur HTTP Python (recommandée)

```bash
# Se placer dans le dossier du projet
cd "d:\Projets\projet-web\QuaiDesAntiques"

# Démarrer un serveur HTTP simple
python -m http.server 8000
```

Puis ouvrir : `http://localhost:8000/html/menu.html`

#### Option 2 : Live Server (VS Code)

- Installer l'extension "Live Server" dans VS Code
- Clic droit sur `menu.html` → "Open with Live Server"
- Ouverture automatique avec rechargement en temps réel

#### Option 3 : Node.js (si disponible)

```bash
# Installer un serveur simple globalement
npm install -g http-server

# Dans le dossier du projet
http-server -p 8000
```

### Solution de production

Pour un déploiement en production, le fichier serait hébergé sur un serveur web (Apache, Nginx, etc.) où ce problème n'existe pas. Les requêtes `fetch()` fonctionnent normalement avec les protocoles `http://` et `https://`.

### Tests réalisés avec le serveur HTTP

Après mise en place du serveur local, j'ai vérifié que :

- ✅ Le JSON se charge correctement (plus d'erreur CORS)
- ✅ Les 37 items s'affichent dans la page
- ✅ Le filtrage par onglet fonctionne parfaitement
- ✅ Les images Lorem Picsum se chargent
- ✅ Le formatage des prix est correct
- ✅ La navigation clavier reste fonctionnelle

### Apprentissage technique

Cette expérience m'a appris l'importance de comprendre les politiques de sécurité des navigateurs. En développement web moderne, il faut toujours tester avec un serveur HTTP, même pour des projets statiques. C'est une bonne pratique qui évite les surprises et simule l'environnement de production.

![Plats sur tablette](image-17.png)
![Promotions](image-18.png)
![Végétarien](image-19.png)

La majorité des images utilisent des placeholders de Lorem Picsum pour avoir un rendu visuel même en l'absence d'images définitives (n'étant pas le but de ce projet actuellement, sachant que la base de donnée n'est pas encore en place)
