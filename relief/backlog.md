# Relief — backlog

Comment on lit la profondeur sur un écran plat, ce qu'on perd quand on la
jette, et ce qu'on peut en faire : des formes complexes en vrai relief, sans
casque, pour travailler des dimensions spatiales de façon intuitive.

## Ce que c'est, et ce que ce n'est pas

**Ce n'est pas un jeu** : on ne peut pas échouer, il n'y a pas de session
rejouable. C'est un outil d'observation, comme `pas-a-pas/` et `premiers/`.
Seule la partie technique de la charte s'applique. (Le mini-jeu de vol en
relief, lui, vit dans son propre dossier.)

## Le théorème

En projection orthographique, un point (x, y, z) tombe en (x, y) : la
profondeur est jetée. Une rotation d'angle *t* autour de la verticale donne
`x′ = x·cos t + z·sin t`. L'objet **miroir** (z → −z) tournant **à l'envers**
(t → −t) donne `x″ = x·cos(−t) + (−z)·sin(−t) = x·cos t + z·sin t`. La même
formule — vérifié à zéro près sur 500 instants × 40 points, et en direct dans
la station ② du musée.

**Conséquence** : les deux lectures sont (objet, sens direct) et (objet
miroir, sens inverse). Elles sont soudées. Renverser le sens renverse la
main : gauche devient droite. Ce que la projection détruit est le *signe* de
la profondeur.

## Les scènes

Dix-sept, deux familles. **Illusions** (double lecture) : Main, Visage, Masque
creux, Escalier, Sphère, Danseuse, Cube, Cylindre, Double hélice. **Formes**
(sans ambiguïté propre, à voir en relief) : Terre·Lune, Soleil, Tourbillon,
Anneau de fumée, Hopf, Cône de lumière, Puits, Orbitale.

Dix sont actives au départ ; les sept autres attendent en réserve (voir
« Suivi d'usage »).

- **Main** : pose détendue — doigts de longueurs différentes, légèrement
  écartés et fléchis, pouce en opposition, ongles en contour, anneau au
  poignet. Elle s'arrête au poignet comme sur la vidéo d'origine. Une
  première version, à plat et au garde-à-vous, a été jugée irréaliste.
- **Visage** : dôme + reliefs ajoutés un par un (arête et ailes du nez,
  arcades, creux d'orbites, pommettes, lèvres, menton), deux yeux et une
  bouche découpés, oreilles, contours (bord, yeux, bouche, sourcils, nez).
  Les contours sont là parce que, de face, un grésil de points n'a aucun relief.
- **Masque creux** : la même coque vue de l'*intérieur*, ombrée comme si
  éclairée d'en haut à droite. Sans ombre, c'est *exactement* le visage
  (théorème). Avec l'ombre, plus : c'est un test, **voir « Inconnu »**.
- **Escalier** : colimaçon, 22 marches en éventail sur 2 tours, contremarches,
  balustres, rampe. (Remplace la « spirale » : interprétation de la demande,
  le cylindre de points sur une spirale d'or devenait un escalier.)
- **Terre·Lune** : voir ci-dessous.
- **Formes** : tourbillon de Lamb–Oseen, anneau de vortex, fibration de Hopf
  (avec une « porte quantique » = rotation de la sphère de Bloch), cône de
  lumière (v/c réglable), puits de Flamm, orbitale d'hydrogène (s, p, d, f).

### Terre·Lune, d'après le dessin de Pierre

Terre grosse ; Lune petite et collée (diamètre de 1/3 à 1/2 de celui de la
Terre, écart surface à surface réglable), sans respecter les proportions. Dans
la Terre, une bille roule sur la paroi intérieure comme un motard dans un
globe de la mort, sur un grand cercle dont le plan dérive. Sur la Lune, une
bille se promène au hasard **sans jamais faire d'angle** : marche sur la
sphère à courbure géodésique κ(s) continue (somme de trois sinus), intégrée
une fois et mise en cache, donc réversible quand on inverse la vitesse.

L'ancienne vue (la Lune autour du Soleil) devient la scène **Soleil**, en
réserve, et la station ⑩ du musée.

## Le rendu

Aucune allocation par image : points et polylignes en `Float32Array`, rangés
par niveau d'éclat et tracés en une passe par niveau (8 pour les points, 6
pour les lignes). 17 scènes à ≥ 50 images/s, jusqu'à 2 900 points ou 3 650
sommets.

**Projection parallèle et stéréo — un vrai défaut, corrigé.** Dans la v1, les
réglages de relief à deux yeux ne faisaient *rigoureusement rien* sans
perspective (parallaxe mesurée : 0,00 px). Conséquence mathématique : en
projection parallèle l'œil n'a pas de position. Correction : on incline la
direction de projection (`x − œil·z/D`) au lieu de déplacer l'œil.

## Suivi d'usage — un test A/B organique, avec accord

Tout reste dans le téléphone (`localStorage`, en try/catch). Par scène : temps
passé, temps de présence, séances où on est venu (≥ 5 s). Une scène est
**proposée** au retrait si :

1. elle prend moins de **10 %** du temps, une fois qu'elle a eu **8 minutes**
   de présence (la part se compte sur le temps où elle était disponible, donc
   une scène nouvelle n'est pas pénalisée par les anciennes) ;
2. ou elle a été essayée **une seule fois** et on n'y est pas revenu lors
   d'une séance suivante d'au moins **2 minutes** (priorité sur la règle 1).

Garde-fous : rien n'est retiré sans accord ; « garder » est définitif ; une
scène épinglée (Terre·Lune) n'est jamais proposée ; jamais moins de 5 scènes ;
**au plus une proposition par séance** (sinon on harcèle). Retirée → la
suivante de la réserve entre « à l'essai ». Une scène ajoutée dans une
version ultérieure rejoint la réserve toute seule.

19 vérifications automatiques (seuil de 8 min, épinglage, accord, remplaçant,
persistance d'une séance à l'autre, « garder » définitif, plancher, fenêtre
Usage).

**Choix à discuter** : on mesure le temps sur la scène, pas l'« utilité ». Un
proxy honnête mais imparfait ; une scène brève et précieuse serait pénalisée.
D'où l'accord à chaque fois, et « garder ».

## Le musée (« Pourquoi »)

Quatorze démonstrations manipulables, dont les nombres affichés sont ceux que
le code calcule, pas des chiffres recopiés : ① ce qu'on jette · ② deux mondes
une ombre (écart 0,0000000000) · ③ la main et son miroir · ④ la perspective
(écart ∝ 1/d) · ⑤ la brume (avec brume *inversée* : test sur soi) · ⑥ la
parallaxe · ⑦ loucher (trois images) · ⑧ réglages mesurés en direct · ⑨ qui
tire le plus fort · ⑩ le dessin qui ment · ⑪ boost contre rotation · ⑫ vortex
· ⑬ Hopf · ⑭ orbitale, puits, cône. Plus un tuto en trois chapitres (basculer,
voir en relief, mélanger), avec compteur de bascules, réglage d'écartement
qui agit sur l'écran principal, et la collection des 8 combinaisons.

### Les réglages : ce qui change, mesuré

Sur chaque scène, on dessine hors écran réglage éteint puis allumé, et on
compte la part de l'image qui change (pixels). Résultat sur les 17 scènes :
**aucun réglage sans effet visible**, sauf un.

| scène | perspective | brume | stéréo | rotation |
|---|---|---|---|---|
| main | 13 % | 28 % | 14 % | 34 % |
| visage | 17 % | 26 % | 15 % | 28 % |
| sphère | 62 % | 35 % | 60 % | 45 % |
| cube | 91 % | 45 % | 79 % | 92 % |
| cylindre | 73 % | 47 % | 74 % | 96 % |
| terre·lune | 63 % | 47 % | 49 % | 52 % |
| hopf | 46 % | 43 % | 31 % | 20 % |

L'exception, et elle était de moi : le curseur « Pivot 4D » de Hopf affichait
**0 %**. La rotation que j'avais choisie en 4D (dans le plan x₁x₂) revient,
une fois projetée, à tourner l'image autour de la verticale — ce que fait déjà
la vitesse — et à 180° elle retombait sur la même image. Remplacé par une
**porte quantique** (matrice unitaire [[cos g, i sin g],[i sin g, cos g]]) :
effet mesuré **54 %**.

## Corrections de ce que j'avais écrit

1. « L'image fusionnée du milieu ne bascule plus. » **Faux** — Pierre peut la
   faire basculer, et choisir le sens des trois images indépendamment.
2. « Le seuil d'ondulation de la Lune (× 2,1775) est exactement le rapport des
   attractions. » **Faux d'un pour cent.** Le rapport des attractions pures
   Soleil/Terre vaut **2,198** (5,930 contre 2,698 mm/s²). Le seuil est le
   rapport du Soleil à l'accélération orbitale *observée* de la Lune,
   r·Ω² = 2,723 mm/s² : 5,930 / 2,723 = **2,1775**. La différence d'un pour
   cent, c'est le Soleil qui perturbe l'orbite lunaire.
3. « L'écart de perspective vaut à peu près 3/d. » **Faux** : la loi en 1/d est
   juste, la constante dépend de l'objet (≈ 0,6 pour cette main). La station ④
   affiche maintenant le produit écart × d, qui reste presque constant.
4. « Essaie la scène Visage : un indice de profondeur n'y suffit pas » (masque
   creux) : le Visage est une coque *bombée*, pas un masque creux. Réécrit,
   et la scène Masque creux existe maintenant pour de bon.

Une erreur de méthode, aussi : compter les changements de signe de la
courbure pour détecter des boucles. Une boucle ne change pas le signe de la
courbure, elle ajoute un tour ; inflexion et boucle se mesurent séparément.

## Inconnu — à ne pas prendre pour des résultats

- **Pourquoi l'image du milieu peut basculer.** Trois hypothèses dans le
  musée (points épars difficiles à fusionner ; préférence de lecture ;
  rivalité) — aucune n'est testée.
- **Les copies de côté sont-elles indépendantes parce qu'aucune disparité ne
  les contraint ?** Cohérent, non démontré. La littérature sur le *couplage
  perceptif* (Kirkels et al. 2020 ; Klink et al. 2009) décrit des objets
  voisins lus dans le même sens ; trois lectures indépendantes est plus libre
  que ce qu'elle décrit. Je n'ai pas trouvé de source qui le décrive.
- **Masque creux** : je ne peux pas savoir si l'illusion prend avec des points.
- **Quatre lectures d'une sphère de points** (Brouwer et van Ee, via un résumé
  de recherche) : non vérifié ; le théorème suggère que plusieurs de ces
  lectures sont la même comptée deux fois.
- Aucune de ces perceptions ne peut être vérifiée par la machine : seul
  Pierre voit.

## Conformité à la charte (../REGLES-JEUX.md)

Fait :

- un seul `index.html` autonome, sans build, sans dépendance, hors ligne
- esthétique oscilloscope (l'anaglyphe sort du vert : la technique l'impose)
- sauvegarde locale en try/catch ; réglages, usage, écartement, combinaisons
- numéro de version en haut, touchable, ouvre l'Historique
- script de mise à jour automatique (clés `pm_*_relief`)
- zoom tactile et loupe iOS bloqués, pincement bloqué en JS
- écran figé, tient dans la hauteur (vérifié de 320×568 à 390×844)
- français et anglais (tout, musée compris)

Écarts :

- **195 Ko pour un fichier unique** : le musée en fait près de la moitié. À
  charger à la demande si la taille gêne.
- pas de service worker ni de manifeste PWA
- le musée duplique quelques formules (rotation du théorème) plutôt que de
  les partager avec le rendu

## Pistes

- **Mini-jeu de vol en relief** : voir `../vol-relief/`.
- Mesurer les bascules sur plusieurs jours (le compteur existe, pas l'analyse).
- Charger un vrai nuage de points (une main scannée).
- Un vrai test A/B du balancement (la cadence de 150 ms est un choix, pas un
  optimum mesuré).
- Formes de l'espace-temps : géodésiques dans le puits, lentille gravitationnelle,
  diagramme de Penrose.
