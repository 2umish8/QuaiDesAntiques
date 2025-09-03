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

Ici, c'est très important d'avoir le tout en place avant de commencer à travailler sur le CSS, vu que c'est là que le SEO agira le plus, notamment en ce qui concerne la structure des balises et l'utilisation des attributs alt pour les images.
Je fais également attention à l'accessibilité en utilisant des balises sémantiques appropriées, et en utilisant des attributs ARIA lorsque cela est nécessaire.

Par exemple, j'ai des onglets qui permettent de naviguer entre les différentes sections de la page. Chaque onglet est un bouton avec un attribut `role="tab"` et un attribut `aria-selected` pour indiquer l'onglet actif.

### CSS

Pour une page statique, c'est à dire sans interactions dynamiques, le CSS est relativement simple.

En premier lieu, sans me soucier du visuel, je vais établir une structure de base en utilisant des conteneurs flexibles pour organiser les éléments. Cela me permettra de créer une mise en page réactive et adaptable.

J'ai rencontré une légère difficulté à gérer les images et les textes à l'intérieur des articles du menu. J'ai donc pris des exemples d'articles similaires sur d'autres sites pour m'inspirer et trouver des solutions adaptées à mon projet. Le problème majeur étant le texte, qui pouvait varier en longueur. Ce n'était pas un problème en flexbox column vu que les éléments s'adaptaient les uns aux autres. Cependant, en flexbox row, c'est rapidement devenu ingérable, vu que j'avais besoin que les éléments aient tous la même hauteur pour un alignement visuel cohérent, et si j'autorise les éléments à avoir un longueur différente en dépendant de leur contenu, cela pourrait créer des décalages visuels.

C'est là que je me pose des questions sur le génie derrière pinterest qui réussit à arranger des éléments de hauteur et de largeur variables de manière harmonieuse.

Voilà donc l'état actuel du site, avec un CSS simple :
![alt text](image-6.png)

Ensuite, il s'agissait d'appliquer des effets visuels utilisé déjà dans figma, comme les ombres portées, les couleurs etc. J'ai utilisé des propriétés CSS telles que `box-shadow`, `linear-gradient` et `border-radius` pour recréer ces effets dans le code.

![alt text](image-7.png)

Bon, je n'ai toujours pas mis d'image de plat bien que ça soit le sujet principal, mais étant un tâche légèrement fastidieuse, je vais m'en occuper prochainement.

Mon soucis premier, l'accessibilité et la clarté des informations présentées. Je vais m'assurer que tous les éléments de la page sont facilement navigables et compréhensibles, même pour les utilisateurs ayant des besoins spécifiques. Cela inclut l'utilisation de balises ARIA appropriées, des contrastes de couleurs suffisants et une hiérarchie visuelle claire.

#### Responsivité

L'un des plus grand défi, car il faut s'assurer que la mise en page fonctionne sur une variété de tailles d'écran. J'ai utilisé des unités relatives et des media queries pour adapter le design aux différentes résolutions. La clé ici, c'était d'utiliser les outils de développement intégrés au navigateur pour tester et ajuster le design en temps réel.

Et en faisant beaucoup de stress tests, j'ai pu identifier les breakpoints intéressants.

Par exemple, j'ai permis à chaque article de s'adapter à la taille de l'écran avec un flex : 1 (Autrement dit flex grow), cela fait qu'ils tentent de remplir l'espace disponible de manière égale sur leur axe principal. L'axe ici étant l'axe horizontal, le défi était que je voulais une liste d'articles qui s'affichent en ligne avec un wrap (retour à la ligne) lorsque l'espace est insuffisant. Mais dire à un élément de remplir l'espace disponible fait simplement en sorte qu'il prend toute la largeur puis mets les autres à la ligne.

Alors pour experimenter plus rapidement, je suis passé sur Figma pour créer des maquettes et règles de layout.

J'ai pu ainsi visualiser rapidement les différentes configurations possibles et affiner mes choix de design avant de les implémenter en code.

La solution trouvée a été d'utiliser le flex grow, mais en donnant une taille minimale et maximale à chaque article. Cela permet de garantir un certain équilibre visuel, même lorsque l'espace disponible varie.

J'ai choisi 350 - 550 pixels comme taille minimale et maximale pour chaque article. (Au dela de 550, l'article devenait trop large et l'image risquait de ne pas s'afficher correctement)

Cela signifie que lorsqu'au moins 350 pixels sont disponibles, un article remplira l'espace de manière égale avec les autres articles.
Et si c'est moins, l'article ira à la ligne, tandis que les autres articles au dessus s'ajusteront pour remplir l'espace disponible (jusqu'à 550 pixels).

Le breakpoint principal que j'ai identifié se situe autour de 816 pixels, où l'article de la première ligne ne peut pas remplir (550 max), mais il n'y a pas assez pour qu'un autre article s'affiche à côté, créant un trou désagréable dans la mise en page.
C'est donc là que j'ai mis un breakpoint (min-width: 850px pour avoir de la marge).

De cette manière, mon site est devenu plus réactif et s'adapte à n'importe quelle taille d'écran, que ça soit un appareil réel ou un émulateur.

Une fois tout cela fait, reste plus qu'à ajouter les images de plats pour compléter le menu visuellement.
![alt text](image-10.png)
![alt text](image-11.png)
![alt text](image-12.png)
