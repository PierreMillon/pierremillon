# Relief — backlog

Comment on lit la profondeur sur un écran plat — et ce qui arrive quand
on retire les indices.

## Ce que c'est, et ce que ce n'est pas

**Ce n'est pas un jeu** : on ne peut pas échouer, il n'y a pas de session
rejouable. C'est un outil d'observation, comme `pas-a-pas/` et
`premiers/`. Seule la partie technique de la charte s'applique donc.

## Le théorème

En projection orthographique, un point (x, y, z) tombe en (x, y) : la
profondeur est jetée. Une rotation d'angle *t* autour de la verticale
donne

    x′ = x·cos t + z·sin t

Prenons l'objet **miroir** (z → −z) tournant **à l'envers** (t → −t) :

    x″ = x·cos(−t) + (−z)·sin(−t) = x·cos t + z·sin t

C'est la même formule. Vérifié numériquement sur 500 instants × 40
points : **écart exactement nul**, pas un epsilon.

### La conséquence qui surprend

Les deux lectures possibles ne sont pas « le même objet dans deux sens ».
Ce sont **(objet, sens direct)** et **(objet miroir, sens inverse)**, et
elles sont soudées. On ne peut pas choisir le sens sans choisir la forme.

Or le miroir d'une main gauche est une main droite. Donc au moment où le
cerveau bascule le sens de rotation, il bascule la main. Une seule
bascule, deux effets qui semblaient indépendants. C'est la question que
Pierre a posée en regardant la vidéo, et c'est la réponse complète.

Dit autrement : ce que la projection détruit, c'est le **signe** de la
profondeur — et le signe de la profondeur est exactement ce qui sépare
une main gauche d'une main droite.

### Ce qui casse l'ambiguïté, et de combien

Écart maximal entre les deux lectures une fois la perspective remise
(œil à *d* rayons d'objet, objet de rayon 1) :

| d | écart max |
|---|---|
| 20 | 0,15 |
| 8 | 0,39 |
| 4 | 0,85 |
| 2,5 | 1,71 |

Plus l'œil est près, plus les deux lectures divergent. À l'infini
(orthographique) elles se confondent exactement.

## La stéréo

Deux vues, décalées latéralement, **regardant droit devant**. Faire
loucher les deux caméras vers l'objet est l'erreur classique : cela
introduit une parallaxe verticale, que l'œil ne sait pas fusionner, et
c'est ce qui donne mal à la tête dans les mauvaises stéréos. On utilise
donc une projection hors axe, dont la parallaxe est nulle dans le plan
z = 0 — le plan de l'écran.

### Le piège, et il était grave

Première version : la stéréo ne faisait **rigoureusement rien** tant que
la perspective était éteinte, c'est-à-dire dans l'état par défaut.
Mesure : parallaxe de 0,00 pixel. C'est mathématiquement inévitable —
en projection parallèle l'œil n'a pas de position, donc le décaler ne
change rien, et le terme en `oeil` se simplifie exactement.

Correction : en projection parallèle on **incline la direction de
projection** plutôt que de déplacer l'œil. On obtient une parallaxe
proportionnelle à la profondeur sans rétablir la perspective — ce qui
est précisément la démonstration qu'on veut : l'objet reste ambigu par
sa projection, et pourtant les deux yeux tranchent.

Parallaxe mesurée après correction, sur la main, échelle 180 px :

| projection | amplitude |
|---|---|
| parallèle | 12,3 px |
| perspective | 13,1 px |

Les deux sont cohérentes et dans la plage confortable de fusion.

Quatre modes : **croisé** (louchez), **parallèle** (regard au loin),
**balancement** (les deux vues alternent, aucun équipement ni effort —
le plus accessible), **anaglyphe** (lunettes rouge/cyan).

## La Lune autour du Soleil

On la dessine presque toujours en spirale à boucles. C'est faux.

**Démonstration sans simulation** : le Soleil tire sur la Lune 2,18 fois
plus fort que la Terre (5,930 contre 2,723 mm/s²). L'accélération de la
Lune pointe donc toujours vers le Soleil, et une trajectoire dont
l'accélération ne change jamais de côté ne peut pas s'incurver dans
l'autre sens.

**Vérification** : une année entière, 157 791 points, courbure
échantillonnée — **zéro changement de signe**, zéro point rétrograde,
vitesse héliocentrique minimale 28,76 km/s (jamais nulle). Ni boucle, ni
rebroussement, ni même une inflexion.

Deux seuils, et aucun n'est ajusté :

| exagération | ce qui arrive | ce que vaut le seuil |
|---|---|---|
| × 2,1775 | les ondulations apparaissent | rapport des attractions Soleil/Terre sur la Lune, **2,1775** |
| × 29,108 | les boucles apparaissent | rapport des vitesses, 29,78 / 1,023 km/s |

Le premier seuil a été trouvé par dichotomie sur la mesure et coïncide
avec le rapport théorique **à quatre décimales**.

### L'erreur que j'ai faite en route

Un premier balayage comptait les changements de signe de la courbure et
concluait « ×5 à ×29 : boucles ; ×50 : convexe ». Absurde. La cause :
**une boucle ne change pas le signe de la courbure** — elle ajoute un
tour. Inflexion et boucle sont deux défauts distincts qu'il faut mesurer
séparément : signe de la courbure d'un côté, mouvement rétrograde de
l'autre.

### L'échelle

L'orbite lunaire fait 0,257 % de l'orbite terrestre. Sur un écran de
300 pixels de rayon : **0,77 pixel**. Invisible. Il faut donc exagérer
pour montrer quoi que ce soit — et c'est l'exagération elle-même qui
fabrique la fausse spirale des manuels.

## Conformité à la charte (../REGLES-JEUX.md)

Fait :

- un seul `index.html` autonome, sans build, sans dépendance
- esthétique oscilloscope : fond noir, points et traits fins en vert
  phosphore, aucune forme pleine (sauf les trois astres, qui sont des
  disques d'un ou trois pixels)
- hors ligne complet : tout est calculé sur place, rien n'est chargé
- sauvegarde locale des réglages (`localStorage`, en try/catch)
- numéro de version affiché en haut, touchable, qui ouvre l'Historique
- script de mise à jour automatique, clés `pm_*_relief`
- zoom tactile et loupe iOS désactivés, pincement bloqué en JS
- écran figé façon application, mise en page qui tient dans la hauteur
- français et anglais
- 60 images par seconde avec 1 500 points, y compris en anaglyphe qui
  dessine deux fois — les points sont rangés par tranche d'éclat et
  tracés en huit passes au lieu de 1 500

Écarts restants :

- **pas de service worker ni de manifeste PWA**
- l'anaglyphe sort du vert phosphore, forcément : il lui faut du rouge
  et du cyan. Écart assumé, c'est la technique qui l'impose
- cinq scènes et trois réglages : c'est beaucoup pour une page. Tenu
  parce que c'est un outil, pas un jeu, et que les cinq scènes servent
  toutes le même et unique propos

## Pistes

- **Le masque creux**, pour de vrai : éclairer le visage et le rendre
  concave. C'est la seule illusion de la page où un indice de profondeur
  ne suffit pas à rétablir la vérité — même la stéréo perd contre le
  préjugé « un visage est convexe ». Il faudrait l'ombrage pour la
  montrer franchement.
- **Mesurer les bascules** : un bouton « j'ai basculé » qui enregistre
  les instants, et une courbe de la durée entre deux bascules. La
  littérature donne une loi gamma ; on pourrait la retrouver sur soi.
- Charger un vrai nuage de points (une main scannée) plutôt qu'une main
  construite au tube.
- Le **balancement** mérite son propre réglage de cadence : l'effet
  dépend beaucoup de la fréquence, et 150 ms est un choix, pas un
  optimum mesuré.
