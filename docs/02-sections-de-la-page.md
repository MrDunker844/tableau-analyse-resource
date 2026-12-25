[← Sommaire](README.md)

# Les parties de la page

La page a cinq onglets, dans le menu à gauche (en haut sur un petit écran).

| Onglet | Partie | Ce qu'elle répond |
|---|---|---|
| Accueil | Gain par jour | Ton gain par jour, par heure et par semaine, réparations non comptées |
| Accueil | À faire en premier | Les 3 achats remboursés le plus vite, dans ton objectif de remboursement |
| Accueil | À surveiller | Ressource manquante, usine à arrêter, ressource à vendre, prix trop anciens |
| Accueil | Mon gain par jour | La courbe de ton gain, un point par jour où tu ouvres la page |
| Mes mines | Mes mines par type | Ta saisie, et à partir de quel état payer l'expert. Voir [05](05-calcul-dune-mine.md) |
| Mes mines | Mes groupes de mines | Facultatif : quand payer l'expert pour des mines qui se ressemblent, par exemple 8 fer près du QG |
| Mes mines | Coller mes mines | Compare une liste de prix à la formule, l'ajoute à ta base et peut créer les groupes |
| Mes mines | Formule du prix de l'expert, par type | La formule de chaque type. Voir [06](06-prix-du-payment.md) |
| Mes usines | Mes niveaux | Ta saisie : niveau de joueur, taxe, usines |
| Mes usines | Ce que rapportent mes usines | La marge et le délai de remboursement. Voir [08](08-usines.md) |
| Mes usines | Production et besoins | Ce que tu produis, ce que tes usines consomment, et la différence |
| Simulateur | J'ai un budget, j'achète quoi ? | Les achats à faire avec ton budget, du plus vite remboursé au plus lent, et le gain total |
| Simulateur | Faut-il construire cette mine ? | Oui ou non, selon le % du scanner. Voir [07](07-pourcentage-minimum.md) |
| Simulateur | Pourcentage minimum par type de mine | Le % à atteindre en boss, payment, kit, ou moitié payment moitié boss |
| Simulateur | Calcul pour une mine | Le bilan d'une mine par semaine, et quand payer l'expert. Voir [05](05-calcul-dune-mine.md) |
| Simulateur | Ce que rapporte chaque type de mine | Argent produit, coût des réparations et gain net de chaque type, par heure, jour et semaine |
| Prix et suivi | Mettre à jour les prix | Remplace les prix du marché. Voir [03](03-mettre-a-jour-les-prix.md) |
| Prix et suivi | Prix d'une ressource | La courbe du prix, un point à chaque mise à jour des prix |
| Prix et suivi | Ma progression | Un relevé par jour où tu ouvres la page |
| Prix et suivi | Sauvegarde | Copier ou restaurer tes données. Voir [04](04-sauvegarde.md) |

Tant que tu n'as indiqué ni usine ni mine, l'accueil affiche « Pour commencer ». L'objectif de remboursement se règle dans « Faut-il construire cette mine ? ».

## Coller mes mines

Une mine par ligne : **type, qualité, bonus, état, près du QG (0 ou 1), prix de l'expert**. Des espaces ou des tabulations séparent les colonnes. Une faute de frappe dans le nom est acceptée.

- **Chaque relevé s'ajoute**, même identique à un autre. Seul « Annuler ce collage » en retire.
- Un écart de plus de 1 % est signalé : c'est peut-être une faute de frappe.
- Une ligne non comprise reste dans la case, pour la corriger.
- « Créer mes groupes » **ajoute** des groupes. Ne le fais qu'une fois par mine, sinon elle est comptée deux fois.
- La formule ne se règle pas toute seule : elle change seulement dans une nouvelle version de la page.

### Liste copiée depuis le jeu

Tu peux coller le texte copié depuis le téléphone (« Mine d'argile… 96% … €/h »). La page calcule alors la qualité, le prix de l'expert, et dit de payer ou d'attendre.

> Qualité = gain par heure ÷ (production à 100 % × bonus × bonus du QG × état × prix du marché)

- **Mets d'abord les prix à jour** : un prix faux de 2 % fausse la qualité de 2 %.
- Colle à part les mines près du QG et les autres : la liste ne dit pas où elles sont.
- Une mine qui gagne plus que le maximum sans bonus est comptée **améliorée au maximum**. Une amélioration partielle est donc mal reconnue.
- Vérifié sur 8 argiles hors QG seulement, le 25/12/2026.
- Cette liste ne contient pas le prix de l'expert : elle ne sert pas à vérifier la formule du payment.

## Fermer une section

Clique sur le titre d'une section pour la fermer (▶), et encore une fois pour la rouvrir (▼). La page retient ton choix. Une section fermée continue de se calculer : rien n'est perdu.

## Trier un tableau

Clique sur un titre de colonne souligné :

1. premier clic : du plus grand au plus petit (▼), ou de A à Z pour les noms ;
2. deuxième clic : dans l'autre sens (▲) ;
3. troisième clic : retour à l'ordre de départ.

Cela marche pour les pourcentages minimum, ce que rapporte chaque type, production et besoins, et tes usines. Les cases sans nombre (« Non », « – », « Jamais ») restent à la fin. Ton choix est enregistré.

**« Bon moment pour vendre »** s'affiche quand un prix dépasse d'au moins 3 % sa moyenne du mois.
