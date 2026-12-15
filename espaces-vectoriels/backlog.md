# Espaces vectoriels — backlog

Jeu-outil pour visualiser et manipuler les notions d'algèbre linéaire 1 (M. Ortiz, CC du 18/12) : une mécanique (déplacer des vecteurs du doigt et voir ce que ça change), 5 terrains qui suivent l'arbre de décision AL1 (questions 1 à 9).

## v1
- Terrain 1 : sev ? (u + λv reste-t-il dans F ? 4 ensembles : droite par 0, droite x+y=1, deux axes, demi-plan).
- Terrain 2 : libre / liée (relation affichée, ajout d'un 3e vecteur w dans ℝ²).
- Terrain 3 : Vect, base, coordonnées (grille déformée par la base, écriture unique ou non).
- Terrain 4 : somme, union, supplémentaires (F ⊕ G = ℝ², F ∪ G pas un sev).
- Terrain 5 : plan de ℝ³ qu'on fait tourner (5x+8y−4z=0 du TD 38, x+y+z=0, x+y+z=1).
- Défis par terrain, sauvegardés en local (clés `ev_`).

## À faire
- Intersection de deux plans de ℝ³ (système → droite), image/noyau quand le chapitre arrivera.
- Rédaction modèle (« Posons », « Soit ») liée à chaque terrain.
- Mode quiz chronométré sur les mêmes figures.

## Conformité à la charte (../REGLES-JEUX.md)
- Fait : un seul index.html, oscilloscope (vert phosphore, fil de fer), hors réseau (aucune lib ni police externe), sauvegarde locale en try/catch, numéro de version + Historique, zoom/loupe désactivés, écran figé, mise à jour automatique (clés `ev_`), son court.
- Écarts : pas de PWA ni service worker, français seulement. Outil pédagogique plutôt que jeu : pas d'échec possible, seule la partie technique de la charte s'applique.

## v2
- Terrain 6 : ℂ et ℝ[X] (Re z = 0 sev, |z| = 2 non, P(1) = 0 sev, deg P = 1 non ; ℝ₁[X] vu comme un plan (a ; b)). TD 3 ; 12 ; 19.
- Terrain 7 : lemme d'expansion (Vect(u₁, u₂) ⊆ F si u₁, u₂ ∈ F ; égalité par deux inclusions). TD 15 ; 27.
- Terrain 8 : équation cartésienne ↔ Vect dans ℝ² (élimination de λ, et sens inverse). TD 22 (Q4) ; 51 (Q1a). Le cas ℝ³ (12x + 2y + 7z = 0) n'est que cité.
- Sept points de l'arbre AL1 couverts par les terrains : 1 à 8 (voir Historique).
