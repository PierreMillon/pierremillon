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

## v7
- Questions : soit une image, soit une image réciproque (plus de double étape) ; énoncé présélectionné, on touche la réponse.
- Panneau de calcul blanc sous la 3D (f(2) = 2² = 4 ; f(x) = 3 ⇔ formule = 3 → x ∈ {…}).
- B en rouge (axe y, cubes, plateau), « A » sur l'axe x, graphe centré, nombres plus petits dans les cubes.
- Mode singletons / intervalles (bandes fluo seulement en intervalles).
- Machine : murs transparents, boule à pics qui tourne (ambiguïté de profondeur) ; clic = « Shtuka ».
- Image réciproque vide : le jeton passe dans f puis tombe dans un trou ∅ derrière la machine.
- Renommé « Image directe / réciproque ».
### Conformité à la charte (../REGLES-JEUX.md)
- Inchangée par rapport aux versions précédentes ; écart restant : résultats seulement en localStorage (i3_log).

## v9
- Rien de présélectionné : on joue librement avec ▶ ◀, puis on sélectionne la réponse et on appuie sur « Valider » (singletons ou intervalles). 1re erreur : FAUX ; 2e : réponse animée + explication.
- Palette : A vert, B bleu azur, plus de rouge ; graduations de l'axe x en vert.
- Anti-débordement : textes du graphe ajustés (police réduite puis …), panneau de calcul limité à 4 lignes, scène 3D dimensionnée pour que « B » ne soit plus coupé.

## v10-v11
- Réponse = cubes de départ ET d'arrivée puis Valider (rejoue la bonne direction) ; cube ∅ dans A pour « image réciproque vide ».
- Une seule ligne de calcul (au clic sur ▶/◀) : f(x) = v ⇔ … ⇔ x = …, qui défile si trop longue.
- Changer de mode garde la même fonction. Cubes et scène agrandis ; clic = cube le plus proche ; Shtuka 4 s puis fumée.

## v12
- Cube ∅ intégré à chaque groupe (A et B), 5 nombres par ensemble ; ∅ envoyé dans le trou ; questions avec ∅ donné ; zone de consigne agrandie (3 lignes).

## v13
- On ne sélectionne plus que la réponse (résultat dans B pour une image, dans A pour une image réciproque) puis Valider ; ▶ ◀ restent libres pour vérifier.
- Cible de test : iPhone 16e (390×844 pt, ≈390×763 visibles).

## v14
- Le trajet du nombre se voit sur le graphe, synchronisé avec la 3D : montée de l'axe A à la courbe (éclair + bip au contact), puis horizontale vers l'axe B ; ◀ = chemin inverse, ∅ qui s'éteint sans antécédent.

## v15
- Trajet sur le graphe rendu plus lisible (boule 9 px, trait 3 px, éclair plus long, vol 1,7 s).
- Conformité à la charte (../REGLES-JEUX.md) : inchangée ; Historique à jour (v15).

## v16
- Ouverture depuis un lien dans Safari (barres du haut/bas, ~630 px utiles) : mise en page compacte automatique (innerHeight<700), bouton ⤢ pour agrandir la 3D (graphe réduit), balises apple-mobile-web-app-capable pour le plein écran depuis l'écran d'accueil.
- Conformité à la charte (../REGLES-JEUX.md) : Historique à jour (v16) ; écart connu inchangé (résultats seulement en localStorage).

## v17
- Bouton ⤢ (agrandir la 3D) retiré.
- Graphe mis à l'échelle : axes calés sur E et sur les valeurs de f (la courbe est rognée), il remplit toute sa zone ; zone du graphe un peu plus haute.
- Fonctions plus variées : x³−3x, |x²−a|, x²−|x|, |x|+x en plus des affines/carrées (racines trouvées numériquement pour la ligne de calcul).
