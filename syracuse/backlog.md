# Syracuse — backlog

On part d'un entier et on applique toujours la même règle : pair, on
divise par deux ; impair, on le triple et on ajoute un. La suite semble
toujours finir par retomber sur 1. Personne ne sait le démontrer — c'est
la **conjecture de Collatz**, ouverte depuis 1937.

## La règle compressée, et pourquoi elle est exacte

Par défaut, le visualiseur applique **(3n+1)/2** d'un seul coup sur un
impair. Ce n'est pas un raccourci d'affichage : si n est impair, 3n+1 est
forcément pair, donc la division par deux qui suit est certaine. C'est la
« fonction de Syracuse » proprement dite, et elle supprime un pas sur
deux.

Conséquence à ne pas cacher, et elle est plus subtile qu'elle n'en a
l'air. La suite compressée est exactement la suite classique privée des
valeurs 3m+1 qui suivent un impair ; le sommet compressé ne peut donc
jamais dépasser le sommet classique. Sur les mille premiers nombres :

| cas | combien | rapport des sommets |
|---|---|---|
| le vol monte vraiment | 748 | exactement ×2 |
| le vol ne monte jamais, dans les deux écritures | 142 | ×1, même sommet |
| le vol ne monte que sans le facteur 1/2 | 109 | entre ×1 et ×2 |

Autrement dit **le facteur 1/2 peut masquer une montée entière** : pour
n = 10, la version compressée ne fait que descendre (sommet 10, au pas 0)
alors que la classique culmine à 16 au pas 2. Les 142 cas à sommet
identique sont exactement les vols qui ne dépassent jamais leur point de
départ — vérifié sans exception.

Pour les vols qui montent, et c'est le cas de tous les détenteurs de
records, le rapport est bien de 2 : le record de 56 991 483 520 pour
n = 704 511 se lit ici 28 495 741 760. Le panneau Records le dit, sans
en faire une règle générale.

Et quand un vol monte, son sommet tombe en moyenne à **37 % du
parcours** : la descente est bien plus longue que la montée.

### Les détenteurs de records sont les mêmes dans les deux règles

Les deux palmarès ont été recalculés séparément, de bout en bout,
jusqu'à 10⁸ : **59 détenteurs de durée et 40 d'altitude de chaque côté,
listes identiques, même ordre d'apparition.** Pas un nombre d'écart.
Seules les valeurs changent — rapport 2 sur les sommets (1 pour les tout
premiers, qui ne montent pas), et pour la durée un écart égal au nombre
de pas impairs : n = 63 728 127 fait 592 pas en compressé et 949 en
classique, soit 357 pas impairs.

La coïncidence sur la durée **n'allait pas de soi** : classique =
compressé + nombre de pas impairs, et cette addition n'est pas monotone.
Rien n'interdisait a priori qu'un nombre batte le record dans une
écriture et pas dans l'autre. C'est donc un constat vérifié jusqu'à 10⁸,
pas une démonstration.

Conséquence pratique : le tableau des Records vaut quelle que soit la
règle choisie dans le jeu.

Repères vérifiés dans le navigateur :

| n | règle | pas | sommet |
|---|---|---|---|
| 27 | (3n+1)/2 | 70 | 4 616 |
| 27 | 3n+1 | 111 | 9 232 |
| 871 | (3n+1)/2 | 113 | 95 498 |

Les valeurs classiques (27 en 111 pas, sommet 9 232) sont celles des
tables publiées : le moteur tombe dessus, ce qui valide la version
compressée par différence.

## Ce que c'est, et ce que ce n'est pas

**Ce n'est pas un jeu** : on ne peut pas perdre, il n'y a ni objectif ni
score. C'est un visualiseur. Conformément à `../CLAUDE.md`, c'est dit
explicitement ici : **seule la partie technique de la charte
`../REGLES-JEUX.md` s'applique**. Les sections conception de jeu
(difficulté progressive, lore, multijoueur) sont sans objet.

## État

Fait :

- Courbe du vol complet, du nombre de départ jusqu'à 1.
- **Cadrage automatique sur les deux axes** : l'ordonnée se règle sur le
  sommet atteint, l'abscisse sur le nombre de pas. Quatre graduations en
  ordonnée, bornes et légende en abscisse.
- Échelle **linéaire ou logarithmique** : sans le log, un vol qui monte à
  100 000 écrase tout le reste contre l'axe.
- n réglable **de 0 à 1 000 000**, au curseur, aux flèches, au hasard, ou
  en **glissant à même la courbe**. Partage des rôles assumé : le curseur
  sert au voyage grossier, les flèches et le glissé avancent d'un seul
  nombre. C'est ce pas de un qui permet de voir deux voisins se
  rejoindre, et c'est comme ça que Pierre a trouvé le couple 462 / 463.
- Le bouton ★ Record saute au plus long vol de la plage, pris dans la
  table calculée hors ligne ; un nouvel appui descend au record
  précédent.
- **Loupe** (bouton ⤢), qui prend la main sur le doigt plutôt que de se
  superposer : les deux usages du glissé ne peuvent pas cohabiter.
  - Allumée : le glissé promène la vue, on agrandit à deux doigts, à la
    double-touche ou à la molette. Le point visé reste sous le doigt —
    sinon on perd ce qu'on regardait au moment même où on l'agrandit.
  - Les graduations suivent alors la **fenêtre visible**, pas le vol
    entier ; le facteur apparaît dans la ligne d'état.
  - Éteinte : la vue d'ensemble est rétablie et le glissé reprend le
    balayage des nombres.
  - Une double-touche au grossissement maximal (×64) ramène à la vue
    d'ensemble : on peut toujours ressortir sans le bouton.
  - Le mode est conservé d'une visite à l'autre, le grossissement non —
    on rouvre toujours sur le vol entier.
- Les deux règles au choix : (3n+1)/2 et 3n+1.
- Sommet marqué d'un trait pointillé jusqu'à l'axe.
- Cas limites : 0 se renvoie à lui-même (la suite ne part jamais), 1 est
  déjà arrivé. Ni l'un ni l'autre ne fait planter le cadrage.
- Panneau **Records** : les nombres qui ont battu un record de durée ou
  d'altitude, calculés hors ligne (voir plus bas).
- Français / anglais, bouton Historique, numéro de version en haut —
  **et toucher ce numéro ouvre l'Historique**, comme le veut la charte.
- Sauvegarde locale de n, de la règle, de l'échelle et de la langue.

## Comment les records ont été calculés

Rien n'est recopié d'une table. Un programme écrit pour l'occasion suit
tous les entiers un par un, en deux temps pour tenir dans la mémoire :

1. le nombre de pas est **mémorisé** pour tout n ≤ 10⁸, dans un tableau
   de 16 bits (200 Mo) ;
2. au-delà, on balaie sans rien stocker : toute suite finit par
   redescendre sous 10⁸, et là on lit la réponse d'un coup.

Pour un n donné on s'arrête aussi dès que la suite passe **sous n** :
tout ce qui est plus petit est déjà connu. Chaque entier n'est donc
visité qu'un petit nombre de fois.

### Le défaut de vitesse de la version 3

La première version exacte mettait **1 500 s par milliard** et annonçait
2,8 milliards de « recours à l'arithmétique illimitée » — soit presque
un par nombre, alors qu'ils devaient être rarissimes. Le secours ne se
déclenchait pas sur un débordement : dès que le vol redescendait sous
son point de départ **en restant au-dessus de 10⁸**, la table mémoire ne
pouvait rien dire, et tout le reste du vol était rejoué en BigInt.

Correction : on ne descend plus « sous n » mais **jusqu'à 10⁸**, en
doubles, et la table prend le relais exactement là où elle commence à
savoir répondre. Plus aucun appel à BigInt dans la boucle chaude.

| | version 3 | version 4 |
|---|---|---|
| par milliard | 1 500 s | ~200 s au début, ~540 s à la fin |
| recours BigInt sur 10¹⁰ | ~9 milliards (projeté) | **4 472** |

Le déclencheur des records d'altitude reste complet malgré l'arrêt
anticipé : le sommet vrai vaut max(sommet partiel, sommet du point
d'arrivée), et le sommet du point d'arrivée est toujours inférieur ou
égal au record déjà atteint — pour n ≤ 10⁸ parce que le point d'arrivée
est plus petit que n, au-delà parce que le plus haut sommet de toute la
plage 10⁸ vaut 1,09 × 10¹⁵, sous tout record ultérieur. Un nouveau
record exige donc que le **sommet partiel** batte le record courant :
rien ne peut passer au travers.

### L'exactitude des entiers — et le piège qui a failli passer

Le raisonnement initial était « le plus haut sommet tient sous 2⁵³, donc
aucun arrondi ». **Il est faux**, et il a coûté neuf records erronés sur
un balayage à 10¹⁰.

Ce n'est pas le sommet qui déborde en premier, c'est le **produit
intermédiaire**. Écrire `(3*v+1)/2` fabrique 3v+1 avant de diviser, et
3v+1 franchit 2⁵³ dès que v dépasse (2⁵³−1)/3 ≈ 3,002 × 10¹⁵ — soit
trois fois plus tôt que le résultat. Au-delà, JavaScript arrondit en
silence : la parité change, la trajectoire part ailleurs, et le vol
calculé n'est plus celui du nombre demandé. Les neuf « records
d'altitude » faux n'étaient pas de vraies altitudes, c'était du bruit
d'arrondi pris pour des sommets.

Deux corrections, dans cet ordre :

1. **L'identité** : pour v impair, (3v+1)/2 = **v + (v+1)/2**, et (v+1)/2
   est entier puisque v est impair. Aucun intermédiaire ne dépasse donc
   le résultat lui-même, et le calcul est exact tant que le résultat tient
   sous 2⁵³. Le seuil de sûreté passe de 3 × 10¹⁵ à
   9 × 10¹⁵.
2. **Le secours** : si le résultat devait franchir 2⁵³, on rejoue ce
   nombre-là en entiers illimités (BigInt). C'est rarissime — zéro cas
   sur 400 000 tirages jusqu'à 10¹⁰ — donc sans effet sur la durée, mais
   les cas existent : n = 319 804 831 culmine réellement à
   707 118 223 359 971 240, très au-dessus de 2⁵³.

**La table publiée jusqu'à 10⁸ est intacte**, et c'est démontrable et non
pas constaté : le plus haut sommet de toute la plage vaut
1 092 571 914 585 050, bien sous le seuil de 3 × 10¹⁵ ; aucune
trajectoire issue de n ≤ 10⁸ ne l'a donc jamais franchi, et toute son
arithmétique était exacte. Les 99 détenteurs ont par ailleurs été
rejoués un par un en entiers illimités : aucun écart.

### Le balayage publié : dix milliards, en 75 minutes

| | |
|---|---|
| portée | 10¹⁰ |
| durée | 4 522 s (75 min) |
| records de durée | 72 |
| records d'altitude | 45 |
| recours aux entiers illimités | 4 472 |
| **record de durée** | n = 9 780 657 630, **707 pas** |
| **record d'altitude** | n = 8 528 817 511, **9 072 297 468 678 299 012** |

Le sommet record vaut **mille fois 2⁵³** : sans le secours en entiers
illimités il était tout simplement inatteignable. Ce n'était donc pas
une précaution théorique.

Deux contrôles, indépendants l'un de l'autre :

- les **117 détenteurs** ont été rejoués un par un en entiers illimités,
  sans une seule dépendance au flottant : **aucun écart**, et les deux
  listes sont strictement croissantes ;
- les deux records se retrouvent dans la littérature sur la règle
  classique 3n+1 : n = 9 780 657 630 est le record de durée connu, et
  n = 8 528 817 511 celui d'excursion, à 18 144 594 937 356 598 024 —
  **exactement le double** du sommet trouvé ici, ce que la règle
  compressée impose pour un vol qui monte.

Mesures : les cent premiers millions en 5,2 s ; le premier milliard en
203 s ; le dixième en 548 s (les vols s'allongent avec n).

## Conformité à la charte (../REGLES-JEUX.md)

Respecté :

- Une seule mécanique : suivre une suite. La règle, l'échelle et n sont
  des réglages, pas des systèmes empilés.
- Esthétique par défaut : fond noir, vert phosphore unique, tracé fin
  vectoriel. L'information passe par le contraste, jamais par une teinte.
- Un seul fichier HTML, sans build, sans dépendance.
- Téléphone d'abord : vérifié sans débordement ni défilement en 320×568,
  390×844, 430×932 et 740×800 (pliable quasi carré).
- Zoom tactile et loupe iOS désactivés ; écran figé (pas de rebond, pas
  de tirage vers le bas) ; `touchmove` multi-doigts et `gesture*` bloqués.
- Sauvegarde locale en try/catch.
- Script de mise à jour automatique présent dès le premier commit,
  `localStorage`/`sessionStorage` préfixés `syracuse`.
- Batterie : aucune boucle d'animation. Une image n'est calculée que
  lorsque quelque chose change, y compris pendant un geste de loupe.
- Gestes multi-doigts gérés à la main (`touch-action: none` sur le
  canevas quand la loupe est allumée, `manipulation` sinon), comme le
  permet `../CLAUDE.md` pour les projets qui en ont besoin.
- Tuto par la pratique : la page s'ouvre sur 27, le vol le plus célèbre,
  et l'indice dit le seul geste à connaître.
- Français et anglais dès le premier jet.

Écarts assumés, à traiter :

- **Pas de PWA ni de hors ligne complet** : pas de manifeste ni de
  service worker pour l'instant. À ajouter — cache `syracuse-vN` qui
  nettoie ses propres anciennes versions, comme prévu par `../CLAUDE.md`.
- **Pas de son.** Une note dont la hauteur suivrait la valeur ferait
  entendre la forme du vol : c'est la piste la plus évidente.
- **Pas de lore absurde**, pas de multijoueur : sans objet pour un
  visualiseur.

## La confluence : pourquoi deux voisins finissent identiques

Pierre a remarqué que 462 et 463 affichent le même nombre de pas (82) et
le même sommet (4 616), avec des courbes qui ne diffèrent qu'au début.
Ce n'est pas une coïncidence, c'est le mécanisme central du problème.

**Deux suites qui se rencontrent une fois ne se quittent plus**, parce
que la règle ne dépend que de la valeur courante. Le premier nombre
commun est le **point de confluence**.

    462 → 231 → 347 → 521 → 782 → 391 → 587 → …
    463 → 695 → 1043 → 1565 → 2348 → 1174 → 587 → …

Les deux atteignent 587 au pas 6, puis partagent 77 valeurs.

### Deux critères, à ne pas confondre

- **Même nombre de pas ⟺ jonction atteinte en autant de pas des deux
  côtés.** C'est une équivalence, pas une observation : si les deux
  mettent *i* et *j* pas à rejoindre la valeur commune et que la queue
  partagée fait *L* pas, les totaux valent *i*+*L* et *j*+*L*. Vérifié
  sur 60 000 couples, sans contre-exemple.
- **Même sommet en plus** : il faut que le sommet global soit atteint
  *après* la jonction. Avant elle, les deux routes diffèrent et l'une
  monte souvent plus haut que l'autre.

### Répartition mesurée

Couples (n, n+1), n jusqu'à 10⁶ :

| | part |
|---|---|
| jonction en 3 pas | 12,5 % (exactement 1/8) |
| jonction en 5 pas ou moins | 25 % |
| jonction en 15 pas ou moins | 38 % |
| **jonction en autant de pas des deux côtés → même compteur** | **47,7 %** |
| plus longue jonction observée | 313 pas |

Même nombre de pas **et** même sommet, n jusqu'à 10⁷ : seulement
**6,8 %** des couples voisins. L'écart avec les 47,7 % vient entièrement
de la condition sur le sommet.

### Structure arithmétique

Les fractions exactes trahissent une règle, et elle se lit modulo 16 :

- **n ≡ 12 (mod 16) → jonction en 3 pas, toujours.**
- **n ≡ 2 (mod 16) → jonction en 4 pas, toujours.**
- n ≡ 4 (mod 8) → 2 ou 3 pas, jamais plus.
- les autres restes : de quelques pas à plus de deux cents.

### Plages d'entiers consécutifs identiques

Entiers d'affilée partageant pas **et** sommet, n jusqu'à 10⁷ :

| longueur | plages | part |
|---|---|---|
| 1 (isolé) | 8 813 909 | 94,54 % |
| 2 | 366 769 | 3,93 % |
| 3 | 128 595 | 1,38 % |
| 4 | 5 740 | 0,06 % |
| 5 | 5 991 | 0,06 % |
| 6 | 1 868 | 0,02 % |

À noter : les plages de 3 sont vingt fois plus fréquentes que celles de
4, et celles de 5 sont même un peu plus nombreuses que celles de 4. La
longueur 4 est anormalement rare.

**Plus longue plage trouvée : 16 entiers consécutifs**, de 8 965 036 à
8 965 051, tous à 223 pas et sommet 53 179 010. Les deux extrémités se
rejoignent sur 378 641, au pas 22 de chaque côté.

### À quelle hauteur de n le phénomène tient-il ? (mesure jusqu'à 4·10⁸)

Mesure refaite en arithmétique exacte, sur quatre ordres de grandeur,
pour répondre à la question « est-ce que ça se dilue quand n grandit ? ».

Délai de jonction *j* des couples (n, n+1), par tranche de 200 000
couples prise au voisinage de chaque borne :

| n jusqu'à | j ≤ 4 | j ≤ 8 | j ≤ 16 | médiane | max | même durée |
|---|---|---|---|---|---|---|
| 10⁴ | 18,7 % | 32,0 % | 38,5 % | 35 | 153 | 42,2 % |
| 10⁵ | 18,8 % | 32,0 % | 38,5 % | 46 | 208 | 45,4 % |
| 10⁶ | 18,8 % | 32,0 % | 38,5 % | 51 | 272 | 47,2 % |
| 3·10⁶ | 18,8 % | 32,0 % | 38,5 % | 54 | 276 | 47,9 % |

**Les colonnes de tête ne bougent pas d'un dixième de point.** Ce n'est
pas un hasard de l'échantillon : « se rejoindre en au plus *j* pas » est
une condition sur les derniers chiffres binaires de n, pas sur sa
taille. La condition est locale et périodique, donc sa fréquence est une
fraction fixée d'avance — c'est la même raison qui donne les 12,5 % =
1/8 de la jonction en 3 pas. Et *j* ≥ 3 toujours : aucun couple voisin
ne se rejoint en moins de trois pas.

Seule la **queue** grandit : médiane 35 → 54, max 153 → 276. Un vol qui
monte plus haut met plus longtemps à retomber sur son voisin.

Plages d'entiers consécutifs à même nombre de pas **et** même sommet :

| n jusqu'à | couples | part | plus longue plage |
|---|---|---|---|
| 10⁶ | 66 998 | 6,70 % | 13 entiers dès 795 201 |
| 10⁷ | 676 780 | 6,77 % | 16 entiers dès 8 965 036 |
| 10⁸ | 6 815 101 | 6,82 % | 20 entiers dès 93 186 987 |
| 4·10⁸ | 27 305 861 | 6,83 % | **23 entiers dès 104 161 282** |

Même tableau en n'exigeant que le même nombre de pas (sommet libre) :

| n jusqu'à | part | plus longue plage |
|---|---|---|
| 10⁶ | 47,72 % | 40 entiers dès 596 310 (67 pas) |
| 10⁷ | 49,65 % | 65 entiers dès 5 772 712 (140 pas) |
| 10⁸ | 51,24 % | 98 entiers dès 98 041 684 (114 pas) |
| 4·10⁸ | 52,09 % | **130 entiers dès 361 486 064 (184 pas)** |

Donc : la **part** est quasi constante (6,8 %, et 52 % sans la condition
de sommet — elle monte très lentement), mais les **plages s'allongent**
régulièrement avec n. Vingt-trois entiers d'affilée qui donnent
exactement la même courbe, ce n'est plus une curiosité isolée.

Scripts : `voisines.mjs` dans le bac à sable de la session.

## Pistes

- Le son, donc : une note par pas, hauteur indexée sur la valeur.
- Un mode « tous les vols » : les mille trajectoires superposées en
  faible intensité, la courante en clair par-dessus.
- L'histogramme des durées pour n de 1 à 1000.
- Dessiner le voisin (n−1 ou n+1) en filigrane derrière la courbe, pour
  **voir** la confluence au lieu de comparer deux captures d'écran.
- Afficher le point de confluence avec le voisin dans la ligne d'état.
- Monter encore la borne de n : le calcul suit sans peine, c'est la
  précision du curseur qui devient le facteur limitant.
