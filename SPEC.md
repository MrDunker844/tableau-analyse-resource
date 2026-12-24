# Spécifications : tableau d'analyse du compte Resources

Version 0.3, 22/12/2026. Statut : réalisé dans `tableau-resource.xlsx`, à tester dans GridCraft.
Changement : pas d'API (crédits payants), toutes les données sont saisies à la main.

## 1. Objectif

Un classeur `.xlsx`, ouvert dans GridCraft, qui répond à cinq questions :

1. Quelles usines sont rentables, et laquelle améliorer en premier ?
2. Quels types de mines rapportent le plus, et où investir ?
3. Que faut-il vendre ou garder en stock ?
4. Mes mines couvrent-elles les besoins de mes usines ?
5. Comment mon compte progresse-t-il dans le temps ?

Hors périmètre : import automatique, action dans le jeu, carte des mines, combats, multi-compte.

## 2. Fonctionnement

Le classeur est autonome : ni script, ni macro, ni connexion. Les résultats se recalculent dès qu'une valeur est saisie.

Mise à jour courante :
1. Relever dans le jeu les stocks, les prix et la trésorerie, puis les saisir.
2. Modifier les mines et les usines seulement si elles ont changé.
3. Changer la date du relevé.
4. Pour garder une trace, copier la ligne « Relevé du jour » et la coller en valeurs dans `Historique`.

## 3. Saisie

Principe : ne saisir que ce que le jeu affiche, une seule fois ; tout le reste est calculé.

| Onglet | À saisir | Quand |
|---|---|---|
| Saisie_Produits | Stock, capacité, prix de vente, prix d'achat, stock à garder | À chaque relevé |
| Saisie_Mines | Par type : nombre, production totale/h, état, qualité, coût d'une nouvelle mine | Si changement |
| Saisie_Usines | Niveau, active ou non, production réelle/h si différente de base × niveau | Si changement |
| Recettes | Rien : prérempli depuis le site officiel (24 usines) | Si le jeu change |
| Paramètres | Date, trésorerie, niveau du joueur, frais de vente, seuils, jours de sécurité | À chaque relevé |

- Cellules à remplir en couleur, cellules calculées protégées visuellement par un autre style.
- Listes déroulantes pour les noms de produits, de mines et d'usines.
- Seuls les produits, mines et usines que tu possèdes ont besoin d'être remplis.
- Un compteur signale les valeurs manquantes ou incohérentes.

## 4. Onglets de résultats

| Onglet | Contenu |
|---|---|
| Tableau de bord | Chiffres clés, 5 actions prioritaires, alertes, date du relevé |
| Usines | Coût, marge/h, produire ou acheter, retour sur amélioration |
| Mines | Revenu/h par type, revenu par mine, amortissement |
| Mines et besoins | Production, besoin, solde, couverture, mines à ajouter |
| Stocks | Valeur, remplissage, autonomie, conseil |
| Historique | Relevés collés et courbes de progression |

## 5. Calculs

Prix net = prix de vente × (1 − frais de vente).

**Usines**
- Coût des intrants/h = somme (quantité par unité × production/h × prix net de l'intrant)
- Marge/h = production/h × prix net − coût des intrants/h − autres coûts/h
- Les intrants sont valorisés à leur prix de vente net même s'ils viennent de tes mines, car tu pourrais les vendre. Si l'intrant est en déficit, c'est le prix d'achat qui s'applique.
- « Produire » si le coût de revient unitaire est inférieur au prix d'achat, sinon « Acheter ».
- Retour sur amélioration (jours) = coût de l'amélioration ÷ (gain de marge/h × 24)

**Mines**
- Revenu/h = production/h × prix net
- Amortissement (jours) = coût d'une nouvelle mine ÷ (revenu/h moyen par mine × 24)

**Mines et besoins**
- Besoin/h = somme des consommations/h des usines actives
- Solde/h = production des mines/h − besoin/h
- Couverture = production des mines/h ÷ besoin/h (« Sans besoin » si le besoin est nul)
- Mines à ajouter = déficit/h ÷ production moyenne/h d'une mine de ce type, arrondi au supérieur
- Statut : Déficit sous 100 %, Équilibre de 100 à 120 %, Excédent au-delà (seuils modifiables)
- Les produits intermédiaires fabriqués par tes usines sont comptés à part des mines.

**Stocks**
- Valeur = quantité × prix net
- Autonomie (jours) = quantité ÷ (déficit/h × 24), seulement si le solde est négatif
- Quantité vendable = quantité − le plus grand entre le stock à garder et le stock de sécurité
- Conseil : « Acheter » si l'autonomie est sous le seuil, « Vendre » s'il y a une quantité vendable, sinon « Garder »

**Historique**
- Un relevé contient : date, trésorerie, valeur des stocks, marge/h des usines, revenu/h des mines, niveau, nombre de mines.

## 6. Contraintes

- Fonctions de tableur courantes seulement (SUMIFS, INDEX/MATCH, IFERROR).
- Une donnée manquante s'affiche « N/D », jamais 0.
- Interface en français, dates en JJ/MM/AAAA.

## 7. Critères d'acceptation

1. Modifier un stock, un prix ou une mine met à jour les résultats concernés.
2. Pour 3 usines et 3 types de mines, les résultats correspondent à un calcul fait à la main.
3. Une valeur manquante est signalée et ne produit aucune erreur de formule.
4. Un relevé collé dans l'historique apparaît sur les courbes.
5. Le classeur s'ouvre et s'enregistre dans GridCraft sans perte de formules, de listes ni de graphiques.

## 8. À vérifier

- **GridCraft** : logiciel annoncé en alpha. Tester formules, listes déroulantes, graphiques et collage en valeurs.
- **Noms** : les noms français sont des traductions, à adapter à ceux du jeu.
- **Frais de vente** : mis à 0 % par défaut, à vérifier dans le jeu.

## 9. Étapes

1. Classeur avec saisie, recettes et onglet Mines et besoins, testé dans GridCraft.
2. Usines, Mines et Stocks.
3. Historique et Tableau de bord.
4. Contrôle avec les vraies données du compte.
