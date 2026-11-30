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
- n réglable **de 0 à 1000**, au curseur, aux flèches, au hasard, ou en
  **glissant à même la courbe** — c'est ainsi qu'on voit la forme des
  vols changer d'un nombre au suivant.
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

Les entiers restent exacts : le plus haut sommet croisé tient très en
dessous de 2⁵³, donc aucun arrondi.

Mesures : les cent premiers millions en 5,8 s ; le milliard en 208 s.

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

## Pistes

- Le son, donc : une note par pas, hauteur indexée sur la valeur.
- Un mode « tous les vols » : les mille trajectoires superposées en
  faible intensité, la courante en clair par-dessus.
- L'histogramme des durées pour n de 1 à 1000.
- Monter la borne de n au-delà de 1000 (le calcul suit sans peine, c'est
  l'affichage du curseur qui demande à être repensé).
