[← Sommaire](README.md)

# Le fichier `mes-mines.csv`

**107 relevés**, un par ligne : la base de connaissances qui sert à vérifier [la formule](06-prix-du-payment.md). Chaque relevé est unique. Un nouveau relevé **s'ajoute** à la fin, il ne remplace jamais un ancien, même pour la même mine.

Séparateur : point-virgule. Décimales : virgule.

| Colonne | Contenu |
|---|---|
| n° | Numéro de ligne |
| type | Type de mine |
| distance (m) | Distance relevée, si connue |
| qualité (%) | Qualité |
| bonus | Bonus d'amélioration, 0 si aucun |
| date | Date du relevé, si connue |
| état (%) | État au moment du relevé |
| près du QG | oui ou non |
| prix payment relevé | Prix affiché par le jeu |
| prix payment prévu au même état | Prix donné par la formule |
| écart (%) | Différence entre les deux |
| production par heure à 100 % d'état | Avec les bonus, sans usure |
| gain par jour en boss | Réparations gratuites, usure comprise |
| gain par jour en payment | Après paiement des réparations, tous les 5 jours |
| payer l'expert à l'état (%) | L'état auquel payer rapporte le plus. Voir [05](05-calcul-dune-mine.md) |
| soit tous les (jours) | Le même rythme, en jours |
| gain par jour à ce rythme | Gain par jour en payant à ce moment-là |
| amélioration max remboursée en (jours) | Délai pour rembourser 13,5 Md |
| verdict | garder, améliorer, garder en boss seulement ou démolir |

## Verdicts

| Verdict | Condition |
|---|---|
| améliorer | L'amélioration maximum est remboursée en 365 jours ou moins |
| garder | Elle gagne de l'argent en payment, mais l'amélioration est trop lente ou déjà faite |
| garder en boss seulement | Elle perd de l'argent en payment |
| démolir | Elle ne gagne rien, même en boss |

## Hypothèses

- Prix du 22/12/2026, une réparation tous les 5 jours.
- Près du QG : QG niveau 4, bonus ×4,6.

Le fichier est une photo : il ne se met pas à jour tout seul.
