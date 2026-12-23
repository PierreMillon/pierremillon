# Backlog — Parabole & Aires

Animation pédagogique (demande de Michael, 23/12) : l'origine des noms
parabole, ellipse, hyperbole, donnés par Apollonius. Un point glisse sur
la courbe ; le carré de côté y et le rectangle de côtés 4 et x ont la même
aire (parabole), il manque un petit rectangle (ellipse), ou il en déborde
un (hyperbole).

**Ce n'est pas un jeu** (pas d'échec possible, pas de session rejouable) :
outil pédagogique comme `pas-a-pas/`. Seule la partie technique de la
charte s'applique.

## Fait

- [x] v1 — Trois modes (parabole / ellipse / hyperbole), curseur, glisser
  sur la courbe, lecture automatique, étymologie grecque et phrase-réflexe
  par mode, son discret

## À faire

- [ ] P1 — Vrai quiz « quel mode ? » à partir d'une aire (carré vs rectangle)
- [ ] P2 — Montrer la coupe du cône correspondante
- [ ] P2 — Anglais

## Conformité à la charte (../REGLES-JEUX.md)

Fait :
- esthétique oscilloscope (fond noir, tracé vert fin, aires hachurées,
  aucune forme pleine hors le point mobile) ; un seul fichier HTML
- hors ligne (service worker réseau d'abord `parabole-aires-v1`) ; sauvegarde
  locale dans un try/catch (`parabole_save`) ; mise à jour automatique
  silencieuse (clés namespacées `parabole-aires`) ; PWA (manifest)
- Historique + numéro de version dans le menu ; écran figé sans défilement
  ni zoom ni loupe

Écarts restants :
- pas d'anglais ; police IBM Plex Mono depuis Google Fonts (écart commun
  à tout le dépôt, voir CLAUDE.md)
- pas de musique ni de mécanique de jeu : sans objet pour un outil pédagogique
