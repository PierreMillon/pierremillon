# Backlog — Rang et matrices

Un petit jeu pour Pierre (algèbre linéaire S2) : **l'histoire du théorème du
rang** (chapitre 1), puis **les matrices** (chapitre 2) — ce qu'on a le droit
de faire (additionner, multiplier) et comment lire une matrice par rapport aux
espaces de départ et d'arrivée.

Tri : priorité décroissante.

## Fait

- [x] v1 — Chapitre 1 : 6 niveaux. Trois à six barres d'entrée (−3 à 3),
  la sortie f(x) calculée en direct ; quand tout tombe à 0 sur un vecteur non
  nul, il est « écrasé » et noté. « J'ai tout trouvé » : si le nombre de
  directions écrasées trouvées égale dim ker f, les sièges se révèlent et
  l'équation dim E = dim ker f + rg f s'allume. Niveau 4 = la fiche 5 (f(x,y,z)
  = (x − y, y − z, z − x), noyau vect(1,1,1), image a + b + c = 0).
- [x] v1 — Chapitre 2, « Lire » : matrice 1×1 à 3×3 modifiable case par case,
  vecteur x modifiable, chaque ligne du produit détaillée, et pour une 2×2 le
  plan avec f(e₁), f(e₂) (les colonnes), l'image du carré unité et f(x).
- [x] v1 — Chapitre 2, « Peut-on ? » : deux formes A (p×q) et B (r×s), trois
  verdicts allumés ou éteints (A + B, A × B, B × A) avec la raison.
- [x] v1 — Français / anglais, sauvegarde locale (`pm_rang`), mise à jour
  automatique, service worker réseau d'abord (`rang-v1`), PWA, écran figé,
  numéro de version et Historique dans le menu ☰.

## À faire

- [ ] Niveaux de rang où le noyau n'est pas dans les axes (matrices 3×3 de
  rang 2 avec noyau oblique), puis « trouver l'image » (équation cartésienne).
- [ ] Chapitre 2 : composition (A × B comme « d'abord B, puis A ») avec le
  plan, et le lien matrice ↔ changement de base.
- [ ] Badge `pm_badges_rang` (convention de ../VISION.md) : « rang » quand les
  6 niveaux sont finis.
- [ ] Musique hypnotique, légère (charte).

## Conformité à la charte (../REGLES-JEUX.md)

- [x] Esthétique oscilloscope : fond noir, tracé vert phosphore, aucune forme
  pleine ni dégradé (sauf les hachures des sièges écrasés), police système
- [x] Smartphone d'abord, letterbox sur grand écran (480 px max)
- [x] Un seul fichier HTML, sans build ; hors ligne complet (aucune police
  ni script réseau)
- [x] Sauvegarde locale seulement (try/catch), types vérifiés au chargement
  (jamais interprétée comme du code), conservée à travers les mises à jour
- [x] Mise à jour automatique silencieuse (rien d'important ne change les
  règles) ; PWA installable, expliqué dans l'Historique
- [x] Français et anglais
- [x] Tuto par la pratique : on tire une barre, la sortie répond
- [x] Écran figé, zoom et loupe iOS bloqués, numéro de version + Historique
- [ ] Une seule mécanique : **écart assumé** — deux chapitres (barres pour le
  rang, éditeur de matrice pour le chapitre 2), demandés ainsi par Pierre ;
  à resserrer plus tard si l'un des deux devient un jeu à part entière
- [ ] « Juicy » : son grave au toucher/à l'écrasement, lueur ; pas encore de
  particules ni de squash
- [ ] Musique, fausses pubs, multijoueur : hors sujet pour un outil
  pédagogique (seule la partie technique de la charte s'applique)

## v2
- Chapitre 2 refait en 4 étapes (vecteur, colonnes, appliquer f, quiz « Peut-on ? »), sans débordement (testé 320/390 px avec police large).
- Menu : « Copier mes résultats ». Chapitre 1 : légende de la matrice et des cases.
