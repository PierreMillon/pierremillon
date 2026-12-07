# Premiers — backlog

Les nombres premiers, ramenés entre 0 et 1 et posés sur une seule ligne.

## La règle

On prend un premier et on le divise par 10 autant de fois qu'il faut
pour tomber entre 0 et 1 :

    7       -> 0,7
    104 729 -> 0,104729
    999 983 -> 0,999983

Ce nombre s'appelle la **mantisse** : m = p / 10^(1 + ⌊log₁₀ p⌋). On
les pose tous sur une ligne de 0 à 1, et on regarde.

## Ce que c'est, et ce que ce n'est pas

**Ce n'est pas un jeu** : on ne peut pas échouer, il n'y a pas de
session rejouable. C'est un outil d'observation, comme `pas-a-pas/`.
Seule la partie technique de la charte s'applique donc.

## Deux faits, et une explication

**1. Rien ne tombe jamais sous 0,1.** Diviser « juste assez » laisse
toujours au moins un chiffre devant la virgule, donc la mantisse vit
dans [0,1 ; 1). Le dixième gauche de la ligne est vide par construction,
pas par accident. C'est visible au premier coup d'œil et ça n'a rien à
voir avec les premiers — tout entier fait pareil.

**2. La ligne penche.** Il y a plus de premiers à gauche qu'à droite :
12,21 % commencent par 1 et 10,48 % par 9, sous un million. Ce n'est ni
l'uniforme (11,111 % partout) ni Benford (30,1 % pour le chiffre 1) :
**les premiers ne suivent pas la loi de Benford**, contrairement à ce
qu'on lit souvent vite.

**L'explication tient en une phrase** : les premiers se raréfient comme
1/ln x, et cette raréfaction opère aussi *à l'intérieur* de chaque
décade — le début d'une décade est plus fourni que sa fin, ce qui penche
la ligne. Plus la décade est haute, moins ln x varie d'un bout à
l'autre, donc plus la pente s'efface.

### La prévision, et son accord avec la mesure

Le nombre de premiers attendu dans une tranche de mantisse [m₁, m₂) est
la somme, sur les décades k, de l'intégrale de dx/ln x entre 10^(k+1)·m₁
et 10^(k+1)·m₂. Aucun paramètre n'est réglé sur la mesure.

(Première version fausse, corrigée : évaluer 1/ln x au lieu de
l'intégrer fait exploser la décade [1, 10), où ln x s'annule en x = 1.
On intègre, et on part de x = 2.)

Écart maximal entre la part mesurée d'un chiffre et sa part prévue,
contre le bruit statistique attendu :

| décade | écart max | bruit attendu |
|---|---|---|
| [10⁴, 10⁵) | 0,266 point | 0,344 |
| [10⁵, 10⁶) | 0,054 point | 0,120 |
| [10⁶, 10⁷) | 0,022 point | 0,041 |
| [10⁷, 10⁸) | **0,0029 point** | 0,0139 |
| [10⁸, 10⁹) | **0,0019 point** | 0,0047 |
| [10⁹, 10¹⁰) | **0,0005 point** | 0,0016 |

L'accord se resserre avec la taille et finit **quatre fois meilleur que
ce que le hasard imposerait**. Sur l'ensemble des premiers jusqu'à 10⁸,
le total prévu par l'intégrale vaut 5 762 209 contre 5 761 455 trouvés,
soit 0,013 % d'écart.

### La pente, décade par décade

Part du chiffre 1 divisée par celle du chiffre 9 — la pente en un seul
nombre :

| décade | premiers | rapport 1 ÷ 9 |
|---|---|---|
| [10², 10³) | 143 | 1,500 |
| [10³, 10⁴) | 1 061 | 1,205 |
| [10⁴, 10⁵) | 8 363 | 1,175 |
| [10⁵, 10⁶) | 68 906 | 1,162 |
| [10⁶, 10⁷) | 586 081 | 1,134 |
| [10⁷, 10⁸) | 5 096 876 | 1,113 |
| [10⁸, 10⁹) | 45 086 079 | 1,099 |
| [10⁹, 10¹⁰) | 404 204 977 | 1,088 |

Elle descend vers 1 sans l'atteindre : la ligne s'aplatit, et il faudrait
l'infini pour qu'elle soit plate.

## Les premiers, fabriqués et non téléchargés

Pierre avait demandé « le maximum de nombres premiers qu'on puisse
retrouver sur Internet ». Un crible fait mieux, sur tous les plans :

- une liste téléchargeable s'arrête vers quelques millions ; le crible
  descend le milliard **dans le téléphone**, en quelques secondes ;
- aucun appel réseau, donc conforme au hors ligne de la charte ;
- il se vérifie. Le compte obtenu doit tomber sur π(x), publié :
  4, 25, 168, 1 229, 9 592, 78 498, 664 579, 5 761 455, 50 847 534.
  Il tombe dessus à l'unité près, à chaque palier.

C'est un crible segmenté sur les impairs : les premiers jusqu'à √n
d'abord, puis des tranches de 4 Mo barrées l'une après l'autre. Rien
n'est gardé en mémoire que les histogrammes — sinon un milliard de
premiers ne tiendrait pas.

Mesures : 10⁶ en 14 ms, 10⁸ en 0,31 s dans le navigateur d'un téléphone
simulé. Le crible tourne dans un fil séparé, sans quoi l'écran se
figerait pendant qu'on glisse le curseur.

### Le piège de vitesse, hors ligne

Une première version du crible hors ligne retrouvait la décade de chaque
premier par une boucle `while (v >= e10) e10 *= 10`, et le faisait deux
fois. Cinquante millions de premiers, dix tours chacun, deux fois : des
milliards de tours pour rien. Or **v ne fait que monter** — la borne de
décade se met à jour une dizaine de fois en tout, pas une fois par
premier. Corrigé, 10⁹ passe de plus de treize minutes à **2,6 s**.

Deuxième piège, au-delà de 10⁹ : le crible ralentissait bien plus que
proportionnellement, et deux balayages jusqu'à 10¹⁰ ont été arrêtés sans
rien produire. Cause : les deux boucles chaudes manipulaient la valeur
réelle, qui franchit 2³¹, là où le moteur JavaScript quitte ses chemins
rapides sur les entiers courts. Or **ces boucles n'ont pas besoin de la
valeur** : elles travaillent à l'intérieur d'un segment de 4 Mo, donc sur
des décalages qui tiennent tous dans un entier court. La valeur vraie
n'est reconstruite que pour les premiers trouvés — 455 millions de fois
au lieu de 5 milliards.

Le temps redevient alors linéaire, et le balayage passe :

| jusqu'à | durée | premiers | π(x) publié |
|---|---|---|---|
| 10⁹ | 2,2 s | 50 847 534 | ✓ |
| 2·10⁹ | 5,3 s | 98 222 287 | ✓ |
| 4·10⁹ | 10,5 s | 189 961 812 | ✓ |
| **10¹⁰** | **27,3 s** | **455 052 511** | ✓ |

Leçon à retenir pour les prochains cribles : ne jamais laisser la valeur
réelle entrer dans une boucle chaude quand un décalage suffit.

## Conformité à la charte (../REGLES-JEUX.md)

Fait :

- un seul `index.html` autonome, sans build, sans dépendance
- esthétique oscilloscope : fond noir, tracé vectoriel fin en vert
  phosphore, aucune forme pleine ni dégradé
- hors ligne complet : rien n'est téléchargé, tout est calculé sur place
- sauvegarde locale des réglages (`localStorage`, en try/catch)
- numéro de version affiché en haut, touchable, qui ouvre l'Historique
- script de mise à jour automatique, clés `pm_*_premiers`
- zoom tactile et loupe iOS désactivés, pincement bloqué en JS
- écran figé façon application, mise en page qui tient dans la hauteur
- français et anglais

Écarts restants :

- **pas de service worker ni de manifeste PWA** : la page ne s'installe
  pas encore proprement à l'écran d'accueil et ne survit pas à une
  coupure réseau au premier chargement
- **le téléphone s'arrête à 10⁹.** Au-delà le crible tient toujours en
  mémoire (il est segmenté) mais l'attente devient longue
- une seule mécanique, mais trois boutons de réglage — à surveiller si
  d'autres vues s'ajoutent

## Pistes

- **Zoomer sur la ligne** : à 10⁸ la ligne est une barre continue. Un
  grossissement local, comme la loupe de `syracuse/`, montrerait les
  premiers un par un et les trous entre eux.
- **Changer de base.** En base 2 la mantisse vit dans [0,5 ; 1) et la
  pente doit être bien plus faible (une décade binaire est étroite,
  donc ln x y varie peu). En base 100, l'inverse. C'est le même
  phénomène vu de plus ou moins loin, et ça se vérifie.
- **Les derniers chiffres** plutôt que les premiers : là, le résultat
  connu est tout autre (biais de Lemke Oliver–Soundararajan sur les
  chiffres consécutifs, 2016), et il n'est pas expliqué par 1/ln x.
- Les écarts entre premiers consécutifs, posés sur la même ligne.
