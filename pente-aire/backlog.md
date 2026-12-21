# Backlog — Pente & Aire

Petit jeu de réflexes pour la licence de maths (demande de Pierre, 21/12) :
dérivées, primitives, changement de variable et intégration par parties.
Une seule mécanique : **toucher la bonne réponse parmi 4**, avec le
graphique qui explique juste en dessous (pente d'une tangente, aire
hachurée, même aire avant/après le changement de variable, rectangle uv de
l'IPP). Niveau 1 seulement pour l'instant : les bases les plus simples.

Notations du TD : IPP ∫u′v = uv − ∫uv′ (u′ = ce qu'on intègre, v = ce qu'on
dérive), t pour le changement de variable, primitives sans bornes.

Tri : priorité décroissante.

## Fait

- [x] v1 — 4 chapitres + « ∗ » (mélange) : 10 dérivées, 9 primitives,
  10 changements de variable (6 « quel changement » + 4 « différentielle »),
  5 IPP (« on pose u′ et v »)
- [x] v1 — Séries de 10 : 4 réponses mélangées, correction + graphique
  complété (dérivée en pointillés, primitive en pointillés, côté « t »)
  qui restent affichés, bouton Suite (jamais d'enchaînement automatique)
- [x] v1 — Compteur d'affilée, jauge de 10 cases, record ; une question
  ratée revient 4 questions plus loin ; « n/N » sous chaque chapitre =
  questions réussies 2 fois de suite
- [x] v1 — Sons courts (Web Audio, débloqué au premier geste), désactivables dans
  le menu
- [x] v1 — Tests iPhone 16e (390 × 763) : pas de défilement, aucune erreur

- [x] v2 — Dérivées : point de tangence glissable au doigt, pente affichée en direct sous le graphique ; après la réponse, la formule est évaluée au point choisi
- [x] v3 — Point de pente (hauteur = pente, couleur selon le signe) + trace de la dérivée dessinée en glissant
- [x] v4 — Constantes variées à chaque série (k·x, (c)′, f = c, f = kx)
- [x] v5 — Aimant sur les points de pente 0 (clic + vibration) ; zone sous le graphique à hauteur fixe (plus de saut d'écran)
- [x] v6 — Effet scope : la courbe de la pente se trace en continu (halo) et s'efface en 2 s
- [x] v7 — Primitives : borne glissable + aire accumulée en trace scope, puis F(x)+C réglable au doigt ; changement de variable : les deux aires restent égales en glissant ; IPP : les deux aires remplissent le rectangle uv
- [x] v8 — Chapitre « ∗ » (mélange) retiré, demande de Pierre : on travaille chapitre par chapitre

## À faire

- [ ] P1 — Niveau 2 : dérivées de produits/quotients/composées (u′v + uv′,
  (e^u)′…), primitives u′uⁿ et u′/u, changements de variable avec bornes,
  IPP avec ln et deux IPP de suite (programme CC2 de Lionel)
- [ ] P1 — Envoyer les réponses à la Forêt des notions (data.js) pour la
  répétition espacée commune
- [ ] P2 — Anglais (la charte demande FR + EN)
- [ ] P2 — Chronos (disque qui se remplit) si Pierre le veut dans un jeu
- [ ] P3 — Mode « sans graphique » pour s'entraîner à la vitesse pure

## Conformité à la charte (../REGLES-JEUX.md)

Fait :
- une seule mécanique ; esthétique oscilloscope (fond noir, tracé vert fin,
  aires hachurées, aucune forme pleine, aucun dégradé) ; tuto par la
  pratique ; sons courts ; smartphone d'abord, affiché tel quel (letterbox)
  sur écran large ; un seul fichier HTML sans build
- hors ligne (service worker réseau d'abord `pente-aire-v1`) ; sauvegarde
  locale dans un try/catch (`pentaire_save`), conservée à travers les mises
  à jour ; mise à jour automatique silencieuse (script copié de l'accueil,
  clés namespacées `pente-aire`) ; PWA (manifest + explication dans
  l'Historique)
- bouton Historique + numéro de version dans le menu ; écran figé sans
  défilement ni zoom ni loupe (viewport, touch-action, user-select,
  touch-callout, gesture*)
- difficulté : un enfant peut toucher des réponses dès la première minute
  (dérivée de x) ; le niveau expert viendra avec les niveaux suivants

Écarts restants :
- pas d'anglais pour l'instant
- police IBM Plex Mono chargée depuis Google Fonts (écart commun à tout le
  dépôt, voir CLAUDE.md : à trancher d'un coup, pas page par page)
- pas de musique (jeu de révision, pas de session d'ambiance) ; pas de
  multijoueur, pas de fausse pub, pas de tests A/B : sans objet ici
- ce n'est pas un jeu d'échec classique (on ne perd pas) : outil de
  révision gamifié ; seule la partie technique de la charte est stricte
