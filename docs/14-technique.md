[← Sommaire](README.md)

# Technique

`resource.html` contient tout : données, calculs, style. Aucune bibliothèque, aucune connexion, rien à installer.

**Ne la modifie pas directement** : elle est fabriquée à partir du dossier `outils`. La marche à suivre est dans `CLAUDE.md`, à la racine du projet.

## Le dossier `outils`

| Fichier | Rôle |
|---|---|
| `page/` | La source de la page, en plusieurs fichiers |
| `donnees.json` | Ressources, mines, usines, prix |
| `releves.txt` | Base de tous les prix de payment relevés, source du CSV |
| `listes-jeu.txt` | Listes copiées depuis le jeu, sans prix d'expert |
| `construire.js` | Fabrique `resource.html` |
| `csv.js` | Fabrique `mes-mines.csv` |
| `controler.js` | Lance tous les contrôles |
| `ajuster.js` | Recalcule la formule du payment |
| `prix.js` | Met à jour les prix livrés avec la page |
| `commun.js` | Partagé par les autres scripts |
| `reference.json`, `prix-copie.txt` | Valeurs figées pour les contrôles |

## Structure

`construire.js` remplace chaque ligne `/*INCLUS fichier*/` de `page.html` par le fichier indiqué. **L'ordre compte** : un fichier utilise ceux qui le précèdent.

| Fichier de `outils/page` | Contenu |
|---|---|
| `page.html` | Les textes et les cases, la liste des fichiers à assembler |
| `style.css` | Couleurs et mise en forme |
| `calculs.js` | Tous les calculs, sans affichage |
| `etat.js` | Données enregistrées, écriture des nombres |
| `formulaire.js` | Remplissage des cases |
| `simulateur.js` | « Faut-il construire ? », calcul pour une mine, gain par type |
| `budget.js` | « J'ai un budget, j'achète quoi ? » |
| `mines.js` | Onglet « Mes mines » |
| `releves.js` | « Coller mes mines » |
| `courbes.js` | Courbes du gain et des prix |
| `tableaux.js` | Tri des tableaux, sections refermables |
| `bilan.js` | Accueil, usines, besoins, progression |
| `onglets.js` | Changement d'onglet |
| `saisie.js` | Réaction à la saisie et au clavier |
| `prix-sauvegarde.js` | Prix collés, copie et restauration |
| `demarrage.js` | Premier affichage |
| `types.js` | Description des données pour l'éditeur. **N'est pas mis dans la page** |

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
| `lireReleves(texte,nqg)` | Lit une liste de mines collée |
| `lireListeJeu(texte,h,prix)` | Lit une liste copiée du jeu, calcule la qualité |
| `groupesDe(L)` | Groupes proposés pour une liste |
| `parGroupe(S)` | Conseil de réparation par type de mine |
| `acheter(S,montant,q)` | Achats conseillés pour un budget |
| `groupe(S,g)` | Conseil de réparation pour un groupe de mines |
| `conseils(S,R)` | Achats conseillés et alertes de l'accueil |
| `lirePrix(t)` | Lecture des prix collés |
| `renduMine()`, `renduUne()`, `renduTypes()`, `rendu()` | Affichage |

## Valeurs à modifier dans `calculs.js`

| Constante | Sens |
|---|---|
| `PA` | Part fixe du payment |
| `CMES` | C mesuré et nombre de relevés, par type |
| `QG` | Bonus du QG, niveaux 0 à 10 |
| `TU` | Prix de l'amélioration maximum |

Exemple : pour ajouter le charbon, ajoute `Coal:[C,1]` dans `CMES`, avec C = (prix − 1 539 254) × qualité × bonus × état × bonus du QG².

## Données enregistrées

Clé `resources-compte-v1` du `localStorage`, en JSON : `f` usines, `m` mines, `plv` niveau, `tax` transport, `prix`, `dprix` date des prix, `h` progression, `r`, `c` et `p` réglages des trois calculs de mines, `t` tri de chaque tableau, `groupes` groupes de mines, `budget` budget en milliards, `hprix` historique des prix, `res` ressource de la courbe, `ferme` sections fermées, `saisie` ancien réglage, plus utilisé.

## Contrôles

`node outils/controler.js`, dernier passage le 25/12/2026 : **1619 contrôles, 0 écart**. Ils comparent les marges des 24 usines à Miners' Toolkit, les payments à tes relevés, l'usure à une simulation par pas de 6 h, et plusieurs cas faits à la main. Ils vérifient aussi que la page se lit sans erreur de code, et que la page, le CSV et la formule écrite dans la documentation sont à jour.
