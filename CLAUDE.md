# Instructions pour Claude — dépôt pierremillon

Portfolio personnel (`pierremillon/pierremillon`), déployé tel quel sur
GitHub Pages depuis `main` (`.github/workflows/deploy-pages.yml`), sans
étape de build — sauf `extrapolation/` qui a son propre build (voir
`extrapolation/source/README.md`).

## La charte s'applique partout, d'office

**Ne jamais demander l'autorisation d'appliquer la charte.** Si un projet
existant s'en écarte, le mettre en conformité sans poser la question —
c'est un défaut à corriger, pas une évolution à proposer. Vaut pour
toutes les règles ci-dessous et celles de `REGLES-JEUX.md`, sur tous les
projets du dépôt, pas seulement sur celui qu'on est en train de toucher.

### Écart connu, à trancher en une fois

**Polices Google chargées depuis le réseau** sur neuf pages (portfolio
compris, plus `tables/`, `soroban/`, `pas-a-pas/`, `bulles-sonores/`,
`sillage/` et ses deux sous-pages). La charte veut « aucun appel serveur
nécessaire pour jouer » : les pages restent jouables sans, les polices de
secours étant déclarées, mais ce sont de vrais appels réseau. C'est un
choix d'identité visuelle qui vaut pour tout le dépôt — soit on héberge
les fichiers (`palais/` le fait déjà pour KaTeX), soit on s'en passe.
À régler d'un coup, pas page par page, et c'est à Pierre de trancher
puisque ça touche l'allure du site.

## Retour visuel et sonore à chaque toucher (règle générale)

**Toute page interactive (jeu, quiz, page d'exercices, y compris les pages
publiées hors du dépôt) donne un retour visuel net ET un petit son à chaque
toucher** — voir `REGLES-JEUX.md` (« Chaque toucher donne TOUJOURS… »).
Vérifier ce point avant de livrer, comme le reste de la charte, et le
corriger d'office sur les pages existantes qui l'oublient.

## Où vit une page : dépôt ou artefact (décidé le 22/12/2026)

- **Jeux et petits exercices** : dans le dépôt (mise en ligne directe, sans
  validation), avec un bouton « Copier mes résultats » dans le menu pour que
  Pierre puisse me les coller dans le chat (pas de serveur, résultats en local).
- **Quiz dont Claude doit lire les résultats** (chronos, diagnostics, tout ce
  qui est important pour le suivi) : artefacts, dont la base est lisible par
  Claude, même si chaque modification demande une validation.

## Tout nouveau jeu ou page d'essai

**Toujours lire `REGLES-JEUX.md` avant de créer un nouveau projet de jeu
et s'y conformer.** C'est la charte de conception fixée par Pierre — une
mécanique, style visuel assumé, hors ligne, sauvegarde locale, PWA,
accessibilité, etc.

**Esthétique par défaut d'un nouveau jeu : oscilloscope / vieux moniteur**
— fond noir, tracé vectoriel fin en vert phosphore, pas de formes pleines
ni de dégradé. C'est le style des derniers jeux de Pierre ; s'en écarter
est un choix à justifier, pas un oubli (détails dans `REGLES-JEUX.md`).

Un nouveau projet (jeu ou page d'essai) :

- vit dans son propre dossier à la racine (ex. `bulles-sonores/`), un seul
  `index.html` autonome quand c'est possible
- a un `backlog.md` dans son dossier, avec une section « Conformité à la
  charte (../REGLES-JEUX.md) » qui liste honnêtement ce qui est fait et
  les écarts restants — ne pas recopier la charte, y renvoyer
- n'est pas ajouté au menu de `index.html` tant qu'il n'est pas prêt
- **est ajouté tout en haut du menu** quand il est prêt : dans `index.html`,
  les entrées sont classées du plus récent au plus ancien (Pierre ne veut
  pas avoir à faire défiler). Le nouveau projet va en première position de
  la première liste de projets (juste sous « Contrôle continu »), avec le
  numéro romain suivant ; les épinglés du haut (compteur d'attention,
  contrôle continu) ne bougent pas
- si ce n'est pas vraiment un jeu (pas d'échec possible, pas de session
  rejouable — ex. un outil pédagogique comme `pas-a-pas/`), le dire
  explicitement dans le backlog : seule la partie technique de la charte
  s'applique alors
- a un bouton « Historique » (ou ⓘ discret) accessible depuis l'écran
  principal, qui ouvre la liste des versions — une ligne par version avec
  ce qui a changé. À mettre à jour à chaque modification poussée sur ce
  projet, jamais laissé en retard par rapport au code
- **affiche son numéro de version dans le menu** (ex. « Version v6 »,
  tiré de la première entrée de l'Historique) : chaque version a un numéro
  et un commentaire qui permettent de retracer l'historique. Règle valable
  pour tous les programmes de Pierre, dès le premier commit. Toucher ce
  numéro ouvre l'Historique
- **désactive systématiquement le zoom tactile et la loupe iOS** (déjà
  demandé pour le jeu d'avion, à refaire à chaque fois) :
  - `<meta name="viewport" content="... user-scalable=no, maximum-scale=1">`
  - `touch-action: manipulation;` (ou `none` si des gestes multi-doigts
    personnalisés sont gérés à la main, comme dans Bulles Sonores) sur le
    corps de page et les éléments interactifs — empêche le double-tap zoom
    et le pincer-zoomer
  - `-webkit-user-select: none; user-select: none;` (empêche la sélection
    de texte qui déclenche la loupe de grossissement)
  - `-webkit-touch-callout: none;` (empêche le menu/la loupe à l'appui long)
- **se comporte comme une application, écran figé** : jamais de défilement
  ni de rebond, on ne peut pas tirer la page vers le bas (vide en haut sur
  iPhone). `html, body { height: 100%; overflow: hidden;
  overscroll-behavior: none; }`, `body { position: fixed; inset: 0; }`,
  mise en page en flex qui tient dans la hauteur de l'écran (tailles
  calculées selon la place), `touchmove` et `gesturestart/change/end`
  bloqués en JS (iOS ignore `user-scalable=no` pour le pincement)
- **a le script de mise à jour automatique**, copié de `index.html`
  (vérification `fetch(..., {cache:'no-store'})` + comparaison d'ETag,
  `localStorage`/`sessionStorage` namespacés au nom du projet pour ne pas
  entrer en collision avec les autres pages du même domaine, rechargement
  silencieux). Sans lui, Pierre teste une version périmée sans le savoir —
  c'est arrivé une fois sur `pas-a-pas/` et `bulles-sonores/`, faute de
  l'avoir ajouté dès leur création. Toujours présent dès le premier commit
  d'un nouveau projet, jamais un ajout tardif.

- s'il a un service worker (hors ligne) : cache nommé `<projet>-vN`, et
  c'est lui qui supprime ses propres anciennes versions à l'activation.
  La page d'accueil ne touche qu'aux service workers de sa propre portée
  (racine) — ne jamais y remettre un nettoyage de tout le domaine, qui
  casserait le hors ligne de tous les projets

## Fusion des PR

Pierre teste en réel sur son téléphone via GitHub Pages, qui ne déploie
que depuis `main`. Donc : **toujours fusionner la PR directement après le
push**, sans attendre une demande explicite — ne pas la laisser en
brouillon en attente. S'il y a un conflit ou un échec CI, le signaler
plutôt que de fusionner en l'état.

**Pas d'Artifact claude.ai pour tester l'application** : Pierre teste
sur le site hébergé, pas ailleurs. Un Artifact seulement quand il demande
explicitement une page de test à part (ex. l'effet oscilloscope).

## Pas à Pas : suivre les TD de licence

`pas-a-pas/` doit, à terme, faire travailler **toutes** les techniques de
calcul, astuces et méthodes des TD et cours de L1 de Pierre (sur son
Google Drive : TD 01 fractions/puissances, TD 02 trinôme, TD 03 exp/ln,
TD 04 dérivation, TD 5 développements/sommes, TD 06 intégration, Analyse 1
TD1/TD2…). Des dizaines de chapitres à étapes, surtout dans ℝ. Avant
d'ajouter des chapitres, regarder le Drive pour les nouveaux TD, et tenir
la feuille de route « Techniques des TD » de `pas-a-pas/backlog.md` à jour.

## Bulles : une seule sensation

Les bulles de `bulles-sonores/` sont la référence du toucher de Pierre
(matière molle, fusion façon gouttes, son au contact). Toute bulle d'un
autre projet — en premier le chapitre Fusion de `pas-a-pas/` — doit avoir
le même toucher et la même sensation. Quand l'un évolue, reporter dans
l'autre.

## Historique utile

- `bastion-orbit/` et `forge-line/` ont été extraits vers leurs propres
  dépôts. Avant extraction, `forge-line/NOTES.md` et
  `bastion-orbit/BACKLOG.md` contenaient déjà des conventions de jeu
  (workflow prototype → Playwright → push direct, son en Web Audio API
  débloqué au premier geste, principe d'IA par règles locales plutôt que
  scriptée) — consultables via `git log --all` si besoin de contexte.
