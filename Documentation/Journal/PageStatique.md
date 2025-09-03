# Réalisation d'une page statique

Après avoir mis en place une base assez claire pour l'organisation visuelle Front-End. Je vais maintenant m'attaquer à la compétence demandée _"Réaliser des interfaces utilisateur statiques web ou web mobile"_

## Maquette de la page

Evidemment, avant de m'attaquer au développement de la page, il est essentiel de créer une maquette. Cette étape me permettra de visualiser la structure et le design de l'interface utilisateur.

Pour cela, je continue sur Figma, mais avec beaucoup plus de facilité grâce à la base que j'ai déjà mise en place.

## Template

Compte tenu du fait que je vais avoir le même header et footer sur toutes les pages, j'ai créé un template de page qui m'a permis de gagner du temps et d'assurer la cohérence de l'interface utilisateur.
![alt text](image-2.png)

## Le contenu

A présent il ne reste plus qu'à faire le body, mais vu que j'ai déjà défini une structure de base dans le wireframe, il me suffit simplement de positionner les éléments à l'intérieur de cette structure, en utilisant les composants que j'ai créés précédemment (boutons, texte etc...)

Après plusieurs itérations et ajustements, j'ai réussi à obtenir un rendu qui correspond à mes attentes. J'ai cependant dû changer de police étant donné que la police d'écriture manuscrite est difficilement lisible à petite taille.

Voilà le rendu final :
![alt text](image-4.png)

## Place au développement

Pour effectuer le développement de la page statique, je vais utiliser HTML et CSS. Je vais commencer par créer la structure de base en HTML, en utilisant les balises appropriées pour le header, le footer et le contenu principal. Ensuite, je vais appliquer le style en CSS pour correspondre à la maquette que j'ai créée sur Figma.

Lorsque j'ai mis la maquette en place, je l'ai fait avec l'idée en tête que je vais le coder ensuite. J'ai donc extensivement, et exclusivement utilisé l'auto-layout de Figma dans tout le projet, ce qui m'a permis de gagner un temps précieux lors de la conversion de la maquette en code, vu que ma structure figma, sera facilement traduisible en structure HTML.

Figma donne directement accès aux propriétés CSS correspondantes en mode dev, ce qui facilite grandement le processus de développement.

La logique d'implémentation est donc très fluide, en faisant de conteneurs de conteneurs aux conteneurs de contenu, ce qui permet une hiérarchisation claire et une gestion simplifiée des styles.

### HTML

D'abord donc, le HTML.

Il s'agit de la structure de base de la page, comprenant les éléments suivants :

- Un header avec le logo, le retour et le menu
- Une barre de navigation
- Un main contenant les articles du menu
- Un footer avec les informations de contact
  ![alt text](image-5.png)

J'utilise "https://placehold.co/344x258" pour les images temporaires, pour m'assurer que la mise en page est correcte avant d'intégrer les vraies images.

### CSS

Pour une page statique, c'est à dire sans interactions dynamiques, le CSS est relativement simple.

En premier lieu, sans me soucier du visuel, je vais établir une structure de base en utilisant des conteneurs flexibles pour organiser les éléments. Cela me permettra de créer une mise en page réactive et adaptable.

J'ai rencontré une légère difficulté à gérer les images et les textes à l'intérieur des articles du menu. J'ai donc pris des exemples d'articles similaires sur d'autres sites pour m'inspirer et trouver des solutions adaptées à mon projet. Le problème majeur étant le texte, qui pouvait varier en longueur. Ce n'était pas un problème en flexbox column vu que les éléments s'adaptaient les uns aux autres. Cependant, en flexbox row, c'est rapidement devenu ingérable, vu que j'avais besoin que les éléments aient tous la même hauteur pour un alignement visuel cohérent, et si j'autorise les éléments à avoir un longueur différente en dépendant de leur contenu, cela pourrait créer des décalages visuels.

C'est là que je me pose des questions sur le génie derrière pinterest qui réussit à arranger des éléments de hauteur et de largeur variables de manière harmonieuse.

Voilà donc l'état actuel du site, avec un CSS simple :
![alt text](image-6.png)
