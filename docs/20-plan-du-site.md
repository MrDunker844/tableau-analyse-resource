[← Sommaire](README.md)

# Plan du site complet

Décidé, réalisé et mis en ligne le 25/12/2026. Maquette validée le 25/12/2026 : `maquette/maquette.html` (chiffres d'exemple).

## Les onglets

| Onglet | Contenu |
|---|---|
| Accueil | Gain par jour, actions les plus utiles, alertes |
| Mes mines | Une ligne par type : nombre, production, conseil de réparation. Puis la formule du prix de l'expert pour chaque type (demandé le 25/12/2026). Entre les deux, des groupes de mines semblables (facultatif) |
| Mes usines | Niveaux, marges, ressources manquantes |
| Simulateur | Achats selon un budget, « Faut-il construire ? », tableaux actuels |
| Prix et suivi | Mise à jour des prix, courbes, sauvegarde |

## Choix

- JavaScript simple, types décrits en commentaires (JSDoc). Ni framework ni bibliothèque.
- Toujours une seule page fabriquée, qui s'ouvre par double-clic.
- Écran d'ordinateur d'abord ; la page reste lisible sur téléphone.
- `mes-mines.csv` sert à affiner la formule du payment. Il n'est pas chargé dans le site.

- **Suivi par type, pas mine par mine** : le compte a environ 300 mines, les saisir une par une est exclu. Le nombre et la production totale, déjà saisis, donnent un rendement moyen, et donc un conseil moyen de réparation.

- **Pas de date de réparation par type** : les réparations mélangent boss et expert, donc l'état varie d'une mine à l'autre. Le site donne l'état à partir duquel payer l'expert ; l'utilisateur compare avec l'état lu dans le jeu.

## Données ajoutées

La clé `resources-compte-v1` et les données actuelles restent. On ajoute seulement :

| Champ | Contenu |
|---|---|
| `releves` | Prix d'expert collés : on ajoute, on ne remplace jamais |
| `nqg` | Niveau de mon QG, 4 au départ |
| `groupes` | Groupes de mines : nombre, type, qualité moyenne, bonus, niveau du QG si elles sont dans son rayon |
| `hprix` | Historique des prix, un relevé par mise à jour |

Un groupe est déjà compris dans le nombre de mines de son type : il n'est jamais compté deux fois.

## Étapes

1. **Fait le 25/12/2026.** `modele.html` coupé en plusieurs fichiers dans `outils/page/`, page fabriquée identique.
2. **Fait le 25/12/2026.** Onglets et accueil.
3. **Fait le 25/12/2026.** Mines par type avec le conseil « payer l'expert à partir de », puis groupes de mines (à la place des mines suivies une par une). Contrôle : une ancienne sauvegarde se recharge sans perte.
4. **Fait le 25/12/2026.** Simulateur de budget.
5. **Fait le 25/12/2026.** Courbes.

À chaque étape : 0 écart, puis essai dans un vrai navigateur.

## Pas prévu

Compte, synchronisation entre appareils, API du jeu, notifications.
