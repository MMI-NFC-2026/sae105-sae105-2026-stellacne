## AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif

J’ai organisé le projet autour de fichiers HTML, CSS, JavaScript et de dossiers dédiés aux médias, aux icônes et aux scripts. J’ai utilisé un dépôt Git pour suivre les modifications, Visual Studio Code pour produire le code et les outils disponibles pour vérifier le rendu du site.

Les styles sont centralisés dans `styles.css` et les interactions sont séparées dans `home.js` et `src/js/photo-lightbox.js`. J’ai repris les textes de `CONTENU.md`, les photographies de `medias/` et leurs crédits afin de conserver une organisation claire et cohérente avec la maquette.

J’ai également consulté les fichiers déjà présents avant chaque modification, contrôlé les liens entre les pages et utilisé les outils de développement du navigateur pour corriger les erreurs d’affichage.

## AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace

J’ai réalisé sept pages HTML reliées entre elles : accueil, liste des producteurs, deux fiches producteur, présentation de l’AMAP, contact et adhésion, et mentions légales. Les pages utilisent des éléments sémantiques comme `header`, `main`, `nav`, `section`, `article`, `figure`, `blockquote` et `footer`.

La mise en page est responsive grâce aux feuilles de style communes, aux media queries et aux dimensions adaptatives des éléments. J’ai repris la charte éditoriale demandée avec Newsreader pour les titres, Libre Franklin pour le texte courant, une hiérarchie claire, une lettrine et des titres équilibrés.

L’accessibilité a été prise en compte avec un lien d’évitement, des textes alternatifs, des libellés de formulaires, des états visibles au clavier, des titres structurés et une navigation responsive.

## AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples

J’ai développé des interactions en JavaScript sans bibliothèque externe. Sur l’accueil, un carrousel permet de faire défiler les trois cartes de producteurs avec les boutons « Précédent » et « Suivant ».

Sur la page des producteurs, les éléments HTML utilisent les attributs `data-product` et `data-label`. Le script lit les choix des menus, affiche les cartes correspondantes et met à jour le compteur de producteurs. J’ai aussi créé une visionneuse avec les boutons précédent, suivant et fermer pour les photographies des fiches producteur.

La page de présentation de l’AMAP utilise un tableau structuré pour présenter les contrats, les producteurs, les prix par distribution et les prix saisonniers. Les formulaires utilisent des éléments `label`, `fieldset`, `legend`, `select` et une case à cocher afin de rendre les champs compréhensibles et utilisables.

## AC14.04 · Mettre en ligne une application Web en utilisant une solution d’hébergement standard

J’ai utilisé GitHub Pages pour publier le site à partir du dépôt du projet. Les liens internes permettent de naviguer entre les différentes pages une fois le site en ligne.