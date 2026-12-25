[← Sommaire](README.md)

# Prix d'un payment

Le jeu ne publie pas cette formule. Elle a été trouvée à partir de tes [107 relevés](12-releves.md).

> **Prix = 1 539 254 + C ÷ (qualité × amélioration × état × bonus du QG²)**

Qualité et état s'écrivent en décimal : 85 % = 0,85. Sans amélioration, mets 1. Hors du rayon du QG, le bonus du QG vaut 1. **Avec ton QG niveau 4, il vaut 4,6, donc C est divisé par 21,16.**

| Mine | C | Relevés |
|---|---|---|
| Gravier | 457 554 | 14 |
| Calcaire | 643 757 | 10 |
| Charbon | 822 498 | 2 |
| Fer | 977 528 | 6 |
| Argile | 1 206 494 | 28 |
| Ilménite | 1 285 824 | 5 |
| Lithium | 1 616 731 | 3 |
| Bauxite | 1 867 427 | 10 |
| Wolframite | 3 936 782 | 10 |
| Pétrole brut | 5 464 378 | 3 |
| Cuivre (chalcopyrite) | 7 065 006 | 12 |
| Or | 33 125 575 | 1 |
| Argent | 38 825 622 | 3 |

## Exemple

Argile à 85 %, sans amélioration, état 60 % :

1 539 254 + 1 206 494 ÷ (0,85 × 1 × 0,60 × 1) = **3 904 929**. Prix réel relevé : 3 910 313.

## Fiabilité

- Écart maximum sur les relevés : **0,59 %**.
- Testée quatre fois sur des prix jamais vus, sans réglage : 21 prix à 0,61 % près, 8 wolframites à 0,44 % près, 15 prix à 0,45 % près, et 8 prix (pétrole, gravier) à 0,14 % près.
- **Types jamais relevés : les C supposés étaient faux.** Ilménite 4,5 fois trop grand, charbon 2,4 fois, lithium 2 fois, bauxite 2,8 fois ; argent 10 fois trop petit, or 6 fois. Tous sont maintenant mesurés.
- Ilménite : 3 nouveaux prix prévus à 0,33 % près, à partir de 2 relevés seulement.
- Sur 6 mines de fer, avec un C encore supposé : 1,6 % près. C est maintenant mesuré.
- La distance et la date n'ont pas d'effet visible.

## Les autres types

Pour le quartz et les diamants, **C est supposé** d'après le prix de base de la mine :

> C ≈ 497 942 × (prix de base ÷ 1 000 000)^0,349

C'est peu sûr : l'erreur typique est d'un facteur 3,4, et elle a atteint 10 pour l'argent. La page affiche « ≈ » ou « supposé ». **Un seul relevé par type** suffit pour corriger.

## Près du QG

Une mine dans le rayon du QG produit plus **et** coûte moins cher à réparer. C est divisé par le **carré** du bonus du QG.

- Diviseur mesuré sur trois types relevés dans le rayon et en dehors : wolframite 21,27, gravier 21,30 et lithium 21,57.
- Carré du bonus au niveau 4 : 4,6 × 4,6 = 21,16.
- **Vérifié au niveau 4 seulement.** Pour les autres niveaux, la règle est supposée la même.

Le fer n'a été relevé que près du QG : son prix hors QG est déduit, à confirmer avec une mine de fer hors QG.
