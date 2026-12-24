[← Sommaire](README.md)

# Pourcentage minimum pour construire

Le tableau répond à une question : **quel % le scanner doit-il afficher pour que la mine soit remboursée à temps ?**

L'objectif est de **1 an** (365 jours). Tu peux le changer dans « Je veux être remboursé en (jours) ».

## Calcul

> Prix de la mine ÷ gain net par jour ≤ 365

- **Prix de la mine** = prix de base × (1 + nombre total de mines ÷ 50). Plus tu as de mines, plus le minimum monte.
- **Gain net par jour** = vente de la production, usure comprise, moins les réparations. Voir [05](05-calcul-dune-mine.md).
- Si tu choisis « Améliorations : Maximum », 13,5 Md s'ajoutent au prix.

## Lire le tableau

| Affichage | Sens |
|---|---|
| 49 % | Construis si le scanner affiche 49 % ou plus |
| ≈ 23 % | Prix du payment supposé, aucun relevé pour ce type |
| Non | Pas remboursée à temps, même à 100 % |

**Le scanner affiche la vraie qualité** : 49 % affichés = 49 % réels.

Un minimum très bas en boss ne veut pas dire qu'il faut construire à 1 % : le jeu déconseille les mines sous 40 % au début, et les accidents ne sont pas comptés.
