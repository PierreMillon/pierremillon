# Backlog — Swipe · o et ∼

Cartes à swiper vrai / faux pour créer des automatismes sur les équivalents,
les petits o et les suites (définition quantifiée, extraites, récurrence).
Source : le CC2 d'Analyse 1 du 17/12/2026 (sujet transcrit sur le Drive de
Pierre), refait à la rentrée. Vitesse d'abord : on a le droit de se tromper.

Version affichée dans le menu ⓘ (« Version v1 »), qui ouvre l'Historique.

## Mécanique (une seule)

- Droite = vrai, gauche = faux, haut = info cachée sous la carte ; boutons
  équivalents sous la carte
- Info ouverte = indice (la carte passe de 10 à 6 XP) + bouton « Aller plus
  loin » → question avancée (+25 XP), puis retour à la carte de départ
- Faux = 0 XP, aucune pénalité ; la carte revient dans 4 cartes ; juste =
  elle revient de plus en plus tard (acquise à partir de 2 réussites)
- La correction reste affichée au-dessus de la pile jusqu'à la réponse suivante

## Fait (v1)

- [x] 30 cartes de base + 30 questions avancées (équivalents, règles interdites,
  petits o, croissances comparées, classiques en 0, suite géométrique, limite
  par ε, suites extraites, suite récurrente)
- [x] Illustrations par carte (rapport → 1, rapport → 0, tube ε, deux
  extraites, barres géométriques)
- [x] Sauvegarde locale (XP, cartes acquises, journal des réponses avec temps)
- [x] « Copier mes résultats » dans le menu pour les coller dans le chat

## À faire

- [ ] P1 — Revenir après chaque entraînement : cartes ratées plus souvent →
  ajuster ou ajouter des cartes ; monter la difficulté si tout est acquis
- [ ] P2 — Une seconde famille de cartes « traduction » (phrase ⇄ formule)
- [ ] P2 — Variantes de chiffres (u_n = (n+2√n)/(3n+1)…) pour le CC de janvier
- [ ] P3 — Version anglaise

## Conformité à la charte (../REGLES-JEUX.md)

Fait :
- Une seule mécanique (glisser une carte) ; tuto par la pratique (une ligne
  de gestes qui disparaît après 8 réponses)
- Oscilloscope : fond noir, tracé vert phosphore, illustrations en fil de fer ;
  ambre seulement pour « faux », jamais la couleur seule (✗ / ✓ aussi)
- Un seul fichier HTML, sans build, hors ligne (service worker réseau
  d'abord, cache `swipe-equivalents-v1` qui supprime ses anciennes versions)
- Sauvegarde locale uniquement (try/catch), conservée à travers les mises à
  jour automatiques ; PWA (manifest, icônes du portfolio)
- Mise à jour automatique copiée de `index.html`, clés `swipeeq_*`
- Zoom et loupe désactivés, écran figé sans défilement ni rebond, `touchmove`
  et `gesture*` bloqués
- Numéro de version dans le menu, Historique à jour
- Sons courts (Web Audio, coupés dans le menu) ; effets : tampon VRAI/FAUX,
  carte qui s'envole

Écarts :
- Pas d'anglais (contenu de maths en français) — à faire
- Pas de musique de fond : volontaire, le but est la vitesse
- Pas un jeu au sens strict (pas d'échec possible, pas de fin) : un outil
  d'entraînement ; seuls les points techniques de la charte s'appliquent
