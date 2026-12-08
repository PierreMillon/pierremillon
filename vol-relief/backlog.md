# Vol·Relief — backlog

Mini-jeu de vol **toujours en relief**, né de la page Relief : un vaisseau
fil de fer, un manche au pouce, un espace tiré au hasard qui se renouvelle
sans fin. Les deux yeux ne sont pas une option : le jeu est conçu en relief
dès le départ.

## La mécanique (une seule)

Piloter dans un espace qui arrive : on pousse le pouce, le vaisseau monte,
descend, glisse. Des anneaux à traverser (points, enchaînement), des rochers
à éviter (3 boucliers). Rien d'autre. Pas de tir, pas de carburant, pas de
niveaux : on a retiré plutôt qu'ajouté.

- **Manche flottant** : on touche n'importe où, l'endroit touché devient le
  centre, la déviation du pouce (rayon 55 px) est le manche. Haut = monter ;
  réglage « inversé » pour qui préfère tirer pour monter. Flèches et ZQSD
  au clavier.
- **Espace procédural** : le chemin des anneaux est une somme de sinus aux
  phases tirées à chaque partie (graine = heure + hasard), donc deux parties
  ne se ressemblent pas (vérifié). Les rochers se placent sur le tronçon
  entre deux anneaux, jamais avant 14 s, de plus en plus nombreux ; les
  anneaux rétrécissent lentement (1,10 → 0,68), la vitesse monte (8 → 19).
- **Un enfant de 3 ans peut jouer dès la première minute** : les 14
  premières secondes n'ont que des anneaux, larges, et rien ne punit.
  Atteindre 100 % reste difficile (anneau serré, rochers, vitesse) : non
  mesuré, pas de joueurs d'essai.

## Le relief

Deux images en perspective, dessinées par deux caméras écartées de *e*,
**recalées pour que le plan du vaisseau (z = 4) tombe à parallaxe nulle**.
Donc : le vaisseau, le texte, le cadre et la jauge sont à la profondeur de
l'écran ; tout l'espace est *derrière*. Modes : croisé (par défaut, c'est
comme ça que Pierre regarde), parallèle, anaglyphe rouge-cyan, mono (pour se
reposer ou comparer). Le réglage « Relief » est l'écart total à l'infini en
pour cent de la largeur d'une image (4 % par défaut, 0–8 %).

**Vérifié par calcul** (test, 30/30) : relief 0 → deux images identiques au
pixel ; parallaxe nulle exactement au plan du vaisseau ; l'écart grandit avec
la distance et plafonne à l'infini à *réglage × largeur d'image* ; devant le
plan du vaisseau, le côté croisé vaut au plus 1/3 du côté lointain (z = 3 :
−8,3 px contre 24,8).

## Ce que dit la recherche, et ce que j'en ai pris

Recherche web faite avant d'écrire (une requête par thème ; ni exhaustive
ni primaire pour la plupart des chiffres).

**Ça existe déjà, depuis longtemps.** SubRoc-3D (Sega, 1982) est cité comme
le premier jeu commercial stéréoscopique (lunettes à obturation) ;
Continental Circus (1987) pour la course ; la Master System avait quatre
jeux « 3-D » (Space Harrier 3-D, Blade Eagle 3-D, Missile Defense 3-D, Maze
Hunter 3-D) ; TrackMania (2006) et CubiCute (2008) avaient un mode
anaglyphe ; la 3DS était conçue pour des jeux en relief sans lunettes.
**Red Alarm** (Virtual Boy, 1995) est le plus proche de ce qu'on fait : un
shooter en fil de fer, noir et rouge, salué pour sa profondeur. Sur
l'itch.io, « Stereoscopic Exploration » est le seul jeu trouvé à regarder
yeux croisés ou parallèles ; je n'ai pas trouvé de *jeu de vol* à vision
libre, ce qui ne prouve pas qu'il n'existe pas.

**Ce que j'en ai pris :**

1. **Le fil de fer sur fond noir marche** pour le relief (Red Alarm) —
   c'est aussi la charte. Les lignes se fusionnent facilement, aucune
   texture à apparier.
2. **Concevoir en relief dès le début, ne pas convertir** (étude de
   l'université de Derby citée par Wikipédia : les jeux 2D convertis en
   relief marchent mal). D'où le recalage sur le plan du vaisseau et
   l'espace construit autour de la profondeur.
3. **Garder l'écart dans une zone confortable** (Ogniewski ; Schild et
   Masuch 2011 ; 1–2° d'écart angulaire cité comme confortable, 1° pour être
   prudent) et **éviter les variations rapides** d'écart. D'où : tout
   derrière l'écran, écart plafonné, objets *éteints* à l'horizon (ils
   naissent noirs, leur écart est maximal quand ils sont invisibles) et
   éteints en passant près de la caméra, donc jamais d'écart brutal.
4. **Le conflit vergence–accommodation** (l'œil fait la mise au point sur
   l'écran mais converge ailleurs) est *le* problème de fond : d'où l'écart
   réglable et le mode Mono pour se reposer, et un avertissement « repos »
   dans les réglages.
5. **Quelques ancres à parallaxe nulle** : cadre, texte, jauge. Elles
   aident l'œil à rester verrouillé. (Pratique courante en vision libre ;
   je n'ai pas de source précise.)
6. **Croisé et parallèle inversent la profondeur** : donc on échange les
   images, au lieu de prétendre que les deux se regardent pareil.

**Ce que je n'ai pas trouvé** : de mesure absolue de confort pour un jeu
(Schild et Masuch concluent qu'il n'y en a pas — il faut tester avec le
public visé sur l'écran visé). Mes valeurs par défaut (4 %, zone de coupe
2,4–3,9) sont **des estimations, pas des résultats**. Seul Pierre, sur son
téléphone, peut dire si c'est confortable.

## Inconnu

- Confort réel (voir ci-dessus). Si 4 % fatigue : baisser ; le réglage existe.
- La difficulté « enfant de 3 ans » n'est pas testée sur un enfant.
- Lisibilité de la jauge et du texte en vision croisée sur petit écran :
  vérifiée en image, pas en perception.
- Anaglyphe : les couleurs sortent du vert (la technique l'impose) ; les
  contrastes dépendent des lunettes et de l'écran.
- Vibration au choc (`navigator.vibrate`) : pas disponible sur iPhone.

## Conformité à la charte (../REGLES-JEUX.md)

Fait :

- un seul `index.html` autonome, sans build, sans dépendance
- esthétique oscilloscope : fond noir, fil de fer vert phosphore, halo
  d'un trait large et pâle, aucune forme pleine (hors fond noir du texte)
- historique, version en haut touchable (ouvre l'Historique), bouton
  Historique dans les réglages
- mise à jour automatique (clés `pm_*_vol-relief`)
- zoom tactile et loupe iOS bloqués ; écran figé qui tient dans la hauteur
  (vérifié 390×844, 844×390, 667×375, 360×640)
- sauvegarde locale en try/catch : record, mode, relief, manche, son, langue
- français et anglais
- son Web Audio débloqué au premier geste (chime d'anneau, choc de rocher),
  vibration au choc ; coupable dans les réglages
- une session rejouable, un échec possible, un record
- ≥ 60 images/s mesurées sur machine de test (pas un téléphone)

Écarts :

- **pas de service worker ni de manifeste PWA** : hors ligne seulement si le
  navigateur garde la page en cache
- pas de musique (« hypnotique, pas envahissante » : à faire)
- pas encore de « juicy » complet : pas de particules à l'explosion d'un
  rocher, pas de squash
- pas de pub factice, pas de multijoueur (hors champ pour un prototype)
- portrait jouable mais petit : une image de 195 px de large ; on invite à
  tourner le téléphone
- **pas dans le menu du portfolio** : pas prêt tant que Pierre n'a pas essayé ;
  le lien est dans Relief (« ✈ Vol »)

## Pistes

- Les formes de Relief (tourbillon, anneau de fumée, Hopf) comme décors.
- Rocher détruit en éclats fil de fer ; chime en accord avec la hauteur.
- Pilotage à l'inclinaison du téléphone (mais le téléphone est tenu devant
  les yeux : à essayer).
- Un mode « croisé étiré » pour grands écrans, un mode de réglage guidé
  (afficher deux croix à fusionner avant le jeu).
