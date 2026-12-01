# Du trait à la bille — backlog

Page de recherche personnelle (proposée par M. Levy) : courbes à noyaux
pondérés → tranches de solides → nœuds en 3D → billes et trampolines →
Syracuse généralisée (a, b, c) → vibration de la bille. Chaque étape a son
modèle interactif, ses avantages, ses inconvénients et une critique
mathématique (ce qui est prouvé, ce qui ne l'est pas).

Ce n'est **pas un jeu** : pas d'échec possible, pas de session rejouable.
Seule la partie technique de la charte s'applique.

## Conformité à la charte (../../REGLES-JEUX.md)

Fait :
- un seul `index.html` autonome, dans son dossier, lié depuis le menu
  (IX·b) et depuis la page Syracuse ;
- bouton « Version v1 » dans la barre du haut, qui ouvre l'Historique ;
- zoom tactile et loupe iOS désactivés (viewport `user-scalable=no`,
  `touch-action: manipulation`, `user-select: none`, `touch-callout: none`,
  gestes iOS bloqués) ;
- script de mise à jour automatique copié de la page d'accueil, clés
  `syrbille_*` ;
- esthétique oscilloscope / phosphore vert.

Écarts assumés :
- **la page défile** : c'est un carnet de 9 étapes avec textes et
  critiques, impossible à faire tenir dans un écran figé. Pas de
  `position: fixed` sur le corps ;
- pas de service worker (pas de hors ligne) ;
- quelques formes pleines (remplissage pâle des formes), pour lire
  l'intérieur et l'extérieur d'une courbe.

## Idées suivantes

- prouver le cas du cône (Dandelin) au propre, niveau L1 ;
- tester la piste f(x)² = a·x² + b·x + c (quadriques) sur l'étape 3 ;
- version 3D de l'étape 7 (champ de noyaux en volume) ;
- lien avec l'analyse spectrale de M. Levy (niveau A : 30 à 50 h).
