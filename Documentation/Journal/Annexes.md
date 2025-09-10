## Mise en place des statuts de developpement sur Clickup
J’ai séparé en 4 étapes logiques dans un modèle kanban:
### Non commencé:
**Backlog** : Le backlog, c’est la liste des “features” à ajouter, à mettre en place éventuellement.
**À faire** : Les tâches à réaliser prochainement, mais qui ne sont pas encore commencées.

### En cours:
**Conception Visuelle/Logique** : Les tâches en cours de conception, que ce soit au niveau visuel (design) ou logique (architecture, planification).
**En developpement** : Les tâches actuellement en développement. C'est ici que le code est écrit et les fonctionnalités sont implémentées. C'est aussi ici que les tests sont effectués, et les bugs sont corrigés. 
**A confirmer** : Les tâches qui nécessitent une validation, une relecture ou une approbation avant de pouvoir avancer.

### Terminé:
**Branche feature** : Les tâches qui ont été développées et qui sont prêtes à être fusionnées dans la branche principale.

### Clôturé:
**Branche developpement** : Les tâches qui ont été fusionnées dans la branche principale et qui sont prêtes pour la mise en production.

## Wireframe

Lors de la conception de cette wireframe sur Excalidraw, je ne me suis pas concentré sur les détails visuels, mais plutôt sur la structure et la disposition des éléments. L'objectif principal était de créer une représentation claire et simple de l'interface utilisateur, en mettant l'accent sur la fonctionnalité et l'expérience utilisateur.

Mais en plus de faire un mockup visuel, j'ai aussi réfléchi à la logique derrière l'interface. Cela inclut la navigation entre les différentes sections, la hiérarchie des informations, et comment les utilisateurs interagiront avec les différents éléments de l'interface. Ce wireframe est donc un mélange de design visuel et de planification logique, visant à créer une expérience utilisateur fluide et intuitive. Mon but, avoir le moins de sources de verités possible lors de la phase de développement.

Ce wireframe s'occupe donc déjà à l'avance de prévoir les components réutilisables, les interactions possibles, les cas d'utilisations, les flux de navigation, les couleurs par type (bouton, texte etc...), etc. En ayant une vision claire de ces aspects dès le début, je peux m'assurer que le développement se déroule de manière efficace et cohérente, en minimisant les ajustements nécessaires plus tard dans le processus.

## Page d'accueil
[Insérer image 1]
[Insérer image 2]

Bien que la différence entre ces deux images soit subtile, elle est significative, à l'origine, la première version était encore plus illisible, utilisant des fonts "stylées" et des couleurs criardes, mais travailler sur un grand écran était un piège, car je ne voyais pas l'écran comme il le serait sur un mobile, c'est en envoyant l'image à moi même sur mon téléphone que j'ai réalisé à quel point c'était illisible, et surtout, difficile à naviguer.

C'est donc la différence entre les deux images, la deuxième est plus épurée, plus lisible, les fonts sont plus simples, et les éléments sont mieux espacés, ce qui rend l'interface plus agréable à utiliser.

J'ai opté pour le mobile first, car la majorité des utilisateurs accèdent aux applications via leurs smartphones. En concevant d'abord pour les petits écrans, je m'assure que l'expérience utilisateur est optimale sur les appareils mobiles, tout en gardant à l'esprit que le design doit également être adaptable aux écrans plus grands.
Mais le plus grand avantage du mobile first, c'est que ça m'oblige à prioriser le contenu et les fonctionnalités les plus importantes. Par expérience, je peux affirmer qu'agrandir un design est beaucoup plus simple que d'essayer de le reduire. Lorsqu'on commence par un design pour grand écran, on a tendance à vouloir y ajouter trop de choses pour remplir l'espace, ce qui peut rendre l'interface encombrée et difficile à naviguer sur un petit écran. En partant du mobile first, je me concentre sur l'essentiel, ce qui conduit à une interface plus épurée et plus facile à utiliser.

J'ai aussi opté pour l'écran d'acceuil, vu que c'est la première impression que les utilisateurs auront de l'application. Un écran d'accueil bien conçu peut capter l'attention des utilisateurs, leur donner une idée claire de ce que l'application offre, et les encourager à explorer davantage. C'est une opportunité de présenter la marque, de mettre en avant les fonctionnalités clés, et de guider les utilisateurs vers les actions que je souhaite qu'ils entreprennent.
Une fois la page d'accueil réussie, le reste de l'application peut suivre une structure similaire, en s'assurant que chaque section est cohérente avec l'ensemble de l'expérience utilisateur.

