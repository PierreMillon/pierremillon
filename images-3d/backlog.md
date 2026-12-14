# Images en 3D — backlog

Jeu-outil pédagogique (images directes et réciproques) : une mécanique (envoyer des éléments dans la machine f, dans un sens ou dans l'autre), un graphe qui suit en haut, 4 défis.

## Fait en v2
- Verdict juste/faux visible après chaque réponse, passage auto si juste.
- Banque de questions générée par calcul (donc vérifiée), 4 fonctions, F contient des valeurs négatives (ensemble vide possible).
- Surlignage fluo des ensembles sur les axes du graphe.

## À faire
- Autres fonctions (non injective, non surjective, f(x) = x + 1, valeur absolue) à choisir.
- Ensembles plus gros.
- Pyramide / boss comme les autres fiches si Pierre le veut.

## Conformité à la charte (../REGLES-JEUX.md)
- Fait : un seul index.html, oscilloscope (vert phosphore, traits fins, 3D en fil de fer), hors réseau (aucune lib ni police externe), numéro de version + Historique, zoom/loupe désactivés, écran figé, mise à jour automatique (clés `i3_`), sons courts.
- Écarts restants : pas de sauvegarde locale (rien à sauvegarder pour l'instant), pas de PWA ni de service worker, français seulement.

## Fait en v3
- Les nombres entrent dans la machine, sont transformes (x, calcul, resultat) puis ressortent.
- Vue isometrique fixe, plus de rotation. Cubes agrandis.

## Fait en v4
- Le nombre rebondit sur la roue et change de valeur au contact.
- Formule sous le cube, f au-dessus, etiquettes A (departs) et B (arrivees).
- Fluo continu entre elements consecutifs.

## Fait en v5
- Etiquettes A et B courtes (plus de debordement), axe des abscisses vert, axe des ordonnees bleu.

## Fait en v6
- Fonctions et valeurs aleatoires a chaque question, plus de compteur ni de boutons fonction/question.
- Question bloquee tant que non reussie ; apres 2 erreurs de suite, reponse expliquee puis question suivante.
- Resultats gardes localement (localStorage i3_log), non envoyes a un serveur.
