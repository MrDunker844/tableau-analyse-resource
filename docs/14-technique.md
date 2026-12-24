[← Sommaire](README.md)

# Technique

`resource.html` contient tout : données, calculs, style. Aucune bibliothèque, aucune connexion, rien à installer.

**Ne la modifie pas directement** : elle est fabriquée à partir du dossier `outils`. La marche à suivre est dans `CLAUDE.md`, à la racine du projet.

## Le dossier `outils`

| Fichier | Rôle |
|---|---|
| `modele.html` | La source de la page |
| `donnees.json` | Ressources, mines, usines, prix |
| `releves.txt` | Prix de payment relevés |
| `mines.txt` | Tes mines, pour le CSV |
| `construire.js` | Fabrique `resource.html` |
| `csv.js` | Fabrique `mes-mines.csv` |
| `controler.js` | Lance tous les contrôles |
| `ajuster.js` | Recalcule la formule du payment |
| `prix.js` | Met à jour les prix livrés avec la page |
| `commun.js` | Partagé par les autres scripts |
| `reference.json`, `prix-copie.txt` | Valeurs figées pour les contrôles |

## Structure

| Repère | Contenu |
|---|---|
| `const D=` | Données : ressources, mines, usines, prix |
| `//CORE` à `//FIN` | Calculs, sans affichage |
| Après `//FIN` | Affichage, saisie, sauvegarde |

## Fonctions principales

| Fonction | Rôle |
|---|---|
| `prixPay(m,q,tu,etat,qg)` | Prix d'un payment |
| `coefP(m)` | C mesuré, ou supposé |
| `semaine(S,c)` | Bilan d'une mine par semaine |
| `optimal(S,c)` | Meilleur état pour réparer |
| `parType(S,o)` | Argent produit et coût, pour chaque type |
| `valeur(t)`, `ordre(V,sens)`, `tris()` | Tri des tableaux marqués `data-tri` |
| `plis()` | Sections refermables |
| `rentab(S,o)` | Pourcentages minimum |
| `calc(S)` | Usines, besoins, gain total |
| `lirePrix(t)` | Lecture des prix collés |
| `renduMine()`, `renduUne()`, `renduTypes()`, `rendu()` | Affichage |

## Valeurs à modifier dans `modele.html`

| Constante | Sens |
|---|---|
| `PA` | Part fixe du payment |
| `CMES` | C mesuré et nombre de relevés, par type |
| `QG` | Bonus du QG, niveaux 0 à 10 |
| `TU` | Prix de l'amélioration maximum |

Exemple : pour ajouter le charbon, ajoute `Coal:[C,1]` dans `CMES`, avec C = (prix − 1 538 813) × qualité × bonus × état × bonus du QG².

## Données enregistrées

Clé `resources-compte-v1` du `localStorage`, en JSON : `f` usines, `m` mines, `plv` niveau, `tax` transport, `prix`, `dprix` date des prix, `h` progression, `r`, `c` et `p` réglages des trois calculs de mines, `t` tri de chaque tableau, `ferme` sections fermées, `saisie` état de « Mes usines et mes mines ».

## Contrôles

`node outils/controler.js`, dernier passage le 24/12/2026 : **1190 contrôles, 0 écart**. Ils comparent les marges des 24 usines à Miners' Toolkit, les payments à tes relevés, l'usure à une simulation par pas de 6 h, et plusieurs cas faits à la main. Ils vérifient aussi que la page, le CSV et la formule écrite dans la documentation sont à jour.
