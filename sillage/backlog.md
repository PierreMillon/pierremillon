# Sillage — backlog

Jeu à un seul axe de contrôle, où la verticale de l'écran n'est pas de
l'espace mais du **futur** : ce qui est en haut arrive dans quelques
secondes. Une latence imposée entre deux déplacements interdit l'esquive
au dernier moment — il faut décider tôt. C'est un jeu d'anticipation,
pas de réflexe, et c'est la seule mécanique.

## Ce que c'est, et ce que ce n'est pas

C'est un **jeu** : on peut échouer (une figure touchée recommence), et
une session se rejoue. La charte s'applique donc en entier.

Deux pages d'essai vivent dans le dossier et ne sont **pas** des jeux :

- `banc/` — l'atelier à six commutateurs, pour comparer les variantes de
  règles sans recharger. Pas d'échec, pas de session.
- `coupe/` — une démonstration de la quatrième dimension, écrite après
  le constat qu'on ne percevait rien de cette dimension dans le jeu. On
  ne perçoit une dimension qu'à travers la continuité des objets qui la
  traversent, et les tranches étaient tirées au sort indépendamment : des
  tranches sans solide. Page d'explication, pas de jeu.

Pour ces deux-là, seule la partie technique de la charte s'applique.

## État

- 11 figures écrites à la main, nommées, qui reviennent — le répertoire
  retient celles qui sont passées, en `localStorage`, dans un try/catch.
- On ne meurt pas : une figure touchée recommence jusqu'à ce qu'elle
  passe. Il n'y a pas de game over, seulement de l'apprentissage.
- Son : clic au mur franchi, avertissement grave une demi-seconde avant
  un mur qui va toucher, coup sourd à l'impact. L'oreille prévient avant
  que l'œil ait fini de lire — c'est une aide à l'anticipation.
- Commandes : flèches ← →, glissement du doigt, P met en pause, M coupe
  le son.

## Conformité à la charte (../REGLES-JEUX.md)

Fait :

- un seul `index.html` autonome, sans build ; une seule mécanique
- sauvegarde locale uniquement, en `localStorage`, toujours en try/catch,
  et conservée à travers les mises à jour (la clé ne change pas)
- numéro de version affiché en haut à droite, touchable, qui ouvre
  l'Historique ; une ligne par version, reconstituée depuis l'historique
  du dépôt
- script de mise à jour automatique, avec les clés nommées d'après la
  page (`sillage`, `sillage-banc`, `sillage-coupe`) pour ne pas entrer en
  collision avec les autres pages du domaine
- zoom tactile et loupe iOS désactivés : `user-scalable=no`,
  `maximum-scale=1`, `touch-action: manipulation`, `user-select: none`,
  `-webkit-touch-callout: none`, et le pincement bloqué en JS puisque iOS
  ignore `user-scalable=no`
- écran figé façon application sur la page de jeu : la page ne défile ni
  ne rebondit, seul le contenu défile pour que le Répertoire déplié reste
  atteignable

Écarts restants, assumés :

- **Polices Google** chargées depuis le réseau (Cormorant Garamond et
  Jost). Le jeu reste jouable sans elles — les polices de secours sont
  déclarées — mais ce n'est pas « aucun appel serveur ». C'est un choix
  qui vaut pour tout le dépôt, pas seulement pour cette page : neuf pages
  font pareil, portfolio compris. À trancher en une fois (héberger les
  fichiers comme `palais/` le fait déjà pour KaTeX, ou s'en passer), pas
  page par page.
- **`banc/` et `coupe/` ne sont pas en écran figé.** Ce sont des pages de
  lecture longue : les figer masquerait du contenu. Le rebond de page y
  est neutralisé, mais le défilement reste volontairement normal.
- **Pas encore de PWA** ni de service worker : la page ne s'installe pas
  à l'écran d'accueil avec un manifeste propre, et ne marche pas hors
  ligne au premier chargement.
- **Anglais absent.** La charte veut français et anglais ; tout est en
  français.
- Pas de fausse pub, pas de multijoueur, pas de retours de non-joueurs —
  les parties de la charte qui supposent un jeu abouti.

## Pistes

- Décider du sort de la quatrième dimension : la démonstration de
  `coupe/` montre que le jeu actuel ne la fait pas percevoir. Soit on
  donne aux tranches un solide commun, soit on abandonne l'idée.
- Anglais, et un manifeste PWA.
- Mesurer si les figures se reconnaissent vraiment : compter les reprises
  par figure, et voir si la courbe descend avec les essais.
