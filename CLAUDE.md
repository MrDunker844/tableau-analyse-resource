# Analyse d'un compte du jeu Resources

Outil personnel pour le jeu mobile GPS **Resources**. Le produit est **une seule page**, `resource.html`, ouverte par double-clic. Pas de serveur, pas de bibliothèque, pas de réseau.

## Consignes de l'utilisateur

- Répondre en **français simple et court**. Expliquer les mots techniques.
- Garder l'outil **très simple** : la première version (tableur) a été refusée car trop complexe.
- **Saisie minimale** : ce qui peut être calculé ne doit pas être demandé (exemple : le prix du payment).
- **Refusé** : API payante du jeu, captures d'écran, outil qui dépend de Claude pour fonctionner.
- Un seul pourcentage par case dans le tableau. Objectif de remboursement : **1 an**.
- Ne jamais demander de mot de passe ni de clé d'API. Ne pas automatiser le jeu : les bots sont interdits.
- Dire clairement ce qui est mesuré, supposé ou non vérifié.

## Fichiers

| Chemin | Rôle |
|---|---|
| `resource.html` | Page livrée. **Fabriquée : ne pas modifier à la main** |
| `mes-mines.csv` | Tous les relevés, un par ligne. **Fabriqué : ne pas modifier à la main** |
| `outils/page/` | **Source de la page**, en plusieurs fichiers. `page.html` les assemble dans l'ordre. Détail : `docs/14-technique.md` |
| `outils/donnees.json` | Ressources, mines, usines, prix du marché |
| `outils/releves.txt` | **Base de connaissances** : tous les prix de payment relevés, source du CSV. On ajoute, on ne modifie ni ne supprime jamais |
| `outils/listes-jeu.txt` | Listes copiées depuis le jeu (gain par heure, sans prix d'expert). On ajoute, on ne modifie ni ne supprime jamais |
| `outils/reference.json`, `outils/prix-copie.txt` | Valeurs figées pour les contrôles. Ne pas actualiser |
| `docs/` | Documentation en français, écrite à la main. Sommaire : `docs/README.md` |
| `SPEC.md`, `tableau-resource.xlsx` | **Première version abandonnée. Ne pas suivre.** Ne pas supprimer sans accord |

## Commandes

Node suffit, rien à installer.

```bash
node outils/construire.js   # page/ + donnees.json -> resource.html
node outils/csv.js          # releves.txt -> mes-mines.csv
node outils/controler.js    # tous les contrôles ; code de sortie 1 si écart
node outils/ajuster.js      # recalcule la formule du payment, n'écrit rien
node outils/prix.js FICHIER AAAA-MM-JJ   # prix du marché copiés -> donnees.json
```

## Modifier la page

1. Modifier les fichiers de `outils/page/`. Les calculs sont dans `calculs.js`, sans accès à l'affichage. Si une donnée change de forme, corriger aussi `types.js`.
2. Ajouter un contrôle dans `outils/controler.js` pour tout nouveau calcul.
3. Lancer `construire.js`, `csv.js`, puis `controler.js` : il faut **0 écart**.
4. Ouvrir la page dans un vrai navigateur : aucune erreur JavaScript, aucun `NaN`, pas de débordement à 500 px de large. `controler.js` ne teste pas l'affichage.
5. Mettre à jour les fiches de `docs/` concernées.

Ne pas changer la clé `resources-compte-v1` ni le format enregistré sans reprendre les anciennes données : l'utilisateur perdrait sa saisie.

## Git et mise en ligne

- Dépôt GitHub **privé**, branche `main`. Le garder privé : il contient les données de jeu de l'utilisateur.
- **Un envoi sur `main` met la page en ligne** par Vercel : https://tableau-analyse-resource.vercel.app. `vercel.json` lance `controler.js`, puis publie seulement `resource.html` sous le nom `index.html`.
- Après un envoi, vérifier que la page en ligne est identique à `resource.html`.
- Ne faire de commit ou d'envoi que si l'utilisateur le demande. Contrôles à 0 écart avant tout envoi.
- La page en ligne et le fichier local n'ont pas la même saisie. Voir `docs/19-mise-en-ligne.md`.

## Ajouter des relevés de payment

1. Tester d'abord la formule actuelle sur les nouveaux prix, **sans réajuster**.
2. Les ajouter **tous** à la fin de `outils/releves.txt`, avec la date. Dans les listes de l'utilisateur, « 1 » dans la colonne QG veut dire « près du QG » : noter 4, son niveau actuel. **Chaque relevé est unique** : ne jamais fusionner, remplacer ni écarter un doublon (demande de l'utilisateur). Puis lancer `ajuster.js`.
3. Reporter `PA`, `CMES` (valeur et nombre de relevés) dans `outils/page/calculs.js`, et corriger la phrase affichée sous le tableau dans `outils/page/page.html`.
4. Mettre à jour `docs/06`, `docs/11`, `docs/12` et `docs/13`, puis suivre les étapes 3 et 4 ci-dessus.

## Pièges connus

- **Le scanner affiche la vraie qualité** depuis la version 2.0.2 (mai 2023). Le guide EVA et le wiki donnent encore l'ancienne règle. Vérifier toute règle dans les notes de version officielles (`docs/17-sources.md`).
- **La taxe de transport est payée à l'achat**, pas à la vente.
- **L'usure compte partout** : état moyen = 1 − 0,02 × jours entre deux réparations.
- Dans les relevés, « cuivre » désigne la mine de **chalcopyrite**. Les données utilisent les noms anglais du jeu.
- C du payment est **supposé** pour 2 types de mines : garder les marques « ≈ » et « supposé ».
- Le QG de l'utilisateur est au **niveau 4** (dit le 24/12/2026). S'il monte de niveau, l'indiquer sur les nouveaux relevés, sans toucher aux anciens.
- Le payment est divisé par le carré du bonus du QG : vérifié au niveau 4 seulement. Le fer n'a été relevé que près du QG.

## À demander à l'utilisateur quand l'occasion se présente

Voir `docs/13-limites.md` : rythme réel de réparation.
