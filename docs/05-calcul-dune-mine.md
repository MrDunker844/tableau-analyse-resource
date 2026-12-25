[← Sommaire](README.md)

# Calcul d'une mine

## Production

> Production par heure = maximum du type × qualité × bonus d'amélioration × bonus QG × état

- **Maximum du type** : voir [09-mines-donnees.md](09-mines-donnees.md).
- **Bonus d'amélioration** : 1 sans amélioration, 5,05 au maximum.
- **Bonus QG** : 1 hors du rayon, de 1,9 à 10 selon le niveau du QG.

## Usure

Une mine perd 4 % d'état par jour et la production baisse d'autant. La page prend l'**état moyen entre deux réparations** :

> État moyen = 100 % − 2 % × nombre de jours entre deux réparations

Cela suppose que la mine revient à 100 % à chaque réparation. Tous les 5 jours : 90 %. Tous les 10 jours : 80 %.

## Les deux colonnes

- **Si tu vends** : production × prix du marché.
- **Si tes usines l'utilisent** : tu évites l'achat **et** le transport. Valable seulement pour la quantité que tes usines consomment. La page ne retire pas ce que tes autres mines fournissent déjà.

> Gain net = vente (ou achat évité + transport évité) − réparations

## Réparations

| Mode | Coût compté |
|---|---|
| Boss | 0 |
| Payment | [La formule](06-prix-du-payment.md), ou un kit s'il coûte moins cher |
| Kit | Prix du kit, transport compris |
| Moitié payment, moitié boss | La moitié d'un payment |

## Quand payer l'expert

Trop tôt, tu paies trop souvent. Trop tard, la mine produit moins **et** la réparation coûte plus cher. La page essaie chaque état de 99 % à 21 % et garde celui qui rapporte le plus, en vendant.

| Mine, prix du 22/12/2026 | Payer quand l'état descend à | Soit tous les |
|---|---|---|
| Wolframite 34 à 47 %, près du QG 4 | 97 % | 18 heures |
| Fer 75 à 90 %, près du QG 4 | 94 % | 1,5 jour |
| Argile améliorée 94 à 100 % | 95 % | 1,25 jour |
| Wolframite 53 %, hors QG | 89 % | 2,75 jours |
| Argile 70 à 100 %, sans amélioration | 83 à 87 % | 3 à 4 jours |
| Calcaire et gravier | 78 à 82 % | 4,5 à 5,5 jours |
| Cuivre 74 à 79 % | 71 à 72 % | 7 jours |

Le cadre de conseil affiche aussi :

- **le prix estimé de l'expert** à cet état, d'après [la formule](06-prix-du-payment.md) ;
- **la production d'ici là**, d'une réparation à 100 % jusqu'au moment de payer, usure comprise, et sa valeur à la vente.

Si un kit coûte moins cher que l'expert, le conseil le dit.

**Plus une mine rapporte, plus il faut la réparer tôt.** Le résultat change avec les prix du marché.

Ce calcul ne compte ni les accidents ni les attaques. Le guide de joueurs conseille de réparer à 88 % ou plus : sous ce seuil, une attaque peut détruire la mine. La page indique ce que coûte cette prudence.

## Comparer tous les types

« Ce que rapporte chaque type de mine » fait ce calcul pour les 15 types, avec une seule mine de chaque, du plus rentable au moins rentable. Au départ : qualité 80 %, sans amélioration, hors QG, en payment. Chaque mine est réparée au moment qui rapporte le plus. En boss, la réparation est supposée tous les 5 jours. Le prix d'achat de la mine n'est pas compté.

## Exemple : cuivre à 77 %, hors QG, payment tous les 5 jours

Prix du 22/12/2026, transport 15 %.

| Par semaine | Si tu vends | Si tes usines l'utilisent |
|---|---|---|
| Production sans usure | 52 779 | 52 779 |
| Production réelle | 47 501 | 47 501 |
| Vente, ou achat évité | 57,0 M | 57,0 M |
| Transport évité | – | 8,6 M |
| Réparations | −18,2 M | −18,2 M |
| **Gain net** | **38,8 M** | **47,3 M** |

Accidents, attaques et défense ne sont pas comptés.

## Le conseil par type de mine

Dans l'onglet **Mes mines**, la page cherche l'état auquel payer l'expert rapporte le plus, pour une mine **moyenne** de chaque type.

- Elle part de ta production totale : production ÷ (nombre × production à 100 %).
- Elle suppose que tes mines sont en moyenne à l'état donné par « Réparée tous les (jours) », soit 90 % pour 5 jours.
- Elle suppose les mines **hors du rayon du QG**. Près du QG, l'expert coûte beaucoup moins cher : fais un groupe.
- Une mine bien meilleure que la moyenne se répare un peu plus tôt, une mauvaise un peu plus tard.

## Les groupes de mines

Un groupe réunit des mines du même type, à la même position par rapport au QG, améliorées ou non. Sa **qualité moyenne** suffit pour savoir quand payer l'expert, si les qualités sont assez proches.

**Exception : l'argent hors du QG.** La réparation y est si chère que le kit bat l'expert pour les mines faibles. Avec une qualité moyenne, le gain peut être faux de 10 à 15 %. Mieux vaut un groupe pour les mines faibles et un autre pour les bonnes.

| Groupe | Qualités | Gain perdu avec la moyenne |
|---|---|---|
| Argile | 70 à 80 % | 0,01 % |
| Argile | 60 à 90 % | 0,1 % |
| Argile | 40 à 100 % | 0,5 % |
| Chalcopyrite | 40 à 100 % | 1,7 % |
| Argile | 20 à 100 % | 2,4 % |

D'où la règle : **30 points d'écart au maximum**. Calculé avec les prix du 22/12/2026. Le prix affiché est celui d'une mine moyenne : une mine moins bonne coûte plus cher, une meilleure moins cher.
