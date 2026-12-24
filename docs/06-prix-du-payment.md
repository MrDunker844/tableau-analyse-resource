[← Sommaire](README.md)

# Prix d'un payment

Le jeu ne publie pas cette formule. Elle a été trouvée à partir de tes [60 relevés](12-releves.md).

> **Prix = 1 538 813 + C ÷ (qualité × amélioration × état × bonus du QG²)**

Qualité et état s'écrivent en décimal : 85 % = 0,85. Sans amélioration, mets 1. Hors du rayon du QG, le bonus du QG vaut 1. **Avec ton QG niveau 4, il vaut 4,6, donc C est divisé par 21,16.**

| Mine | C | Relevés |
|---|---|---|
| Gravier | 458 106 | 5 |
| Calcaire | 644 234 | 6 |
| Fer | 984 929 | 6 |
| Argile | 1 206 313 | 24 |
| Wolframite | 3 938 162 | 10 |
| Pétrole brut | 5 463 632 | 1 |
| Cuivre (chalcopyrite) | 7 068 029 | 8 |

## Exemple

Argile à 85 %, sans amélioration, état 60 % :

1 538 813 + 1 206 313 ÷ (0,85 × 1 × 0,60 × 1) = **3 904 133**. Prix réel relevé : 3 910 313.

## Fiabilité

- Écart maximum sur les relevés : **0,55 %**.
- Testée deux fois sur des prix jamais vus, sans réglage : 21 prix à 0,61 % près, puis 8 wolframites à 0,44 % près.
- Sur 6 mines de fer, avec un C encore supposé : 1,6 % près. C est maintenant mesuré.
- La distance et la date n'ont pas d'effet visible.

## Les autres types

Pour le charbon, le quartz, la bauxite, le lithium, l'ilménite, l'argent, l'or et les diamants, **C est supposé** d'après le prix de base de la mine :

> C ≈ 659 488 × (prix de base ÷ 1 000 000)^0,315

L'erreur typique est d'un facteur 2,5. La page affiche « ≈ » ou « supposé ». **Un seul relevé par type** suffit pour corriger.

## Près du QG

Une mine dans le rayon du QG produit plus **et** coûte moins cher à réparer. C est divisé par le **carré** du bonus du QG.

- Diviseur mesuré sur la wolframite, relevée dans le rayon et en dehors : 21,27.
- Carré du bonus au niveau 4 : 4,6 × 4,6 = 21,16.
- **Vérifié au niveau 4 seulement.** Pour les autres niveaux, la règle est supposée la même.

Le fer n'a été relevé que près du QG : son prix hors QG est déduit, à confirmer avec une mine de fer hors QG.
