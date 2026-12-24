[← Sommaire](README.md)

# Mise en ligne

| Service | Rôle |
|---|---|
| GitHub, dépôt privé `tableau-analyse-resource` | Garde le projet et son historique |
| Vercel | Met la page en ligne à partir de GitHub |

## Ce qui est en ligne

**Seulement la page.** La documentation, le CSV et les scripts restent dans le dépôt privé. L'adresse de la page est accessible à toute personne qui la connaît, mais ta saisie n'y est pas : elle reste dans ton navigateur.

## Relier Vercel, une seule fois

1. Va sur [vercel.com/new](https://vercel.com/new) et connecte-toi **avec GitHub**.
2. Autorise l'accès au dépôt `tableau-analyse-resource`, puis clique sur **Import**.
3. Ne change aucun réglage : ils sont dans `vercel.json`. Clique sur **Deploy**.

## Ensuite

Chaque envoi sur la branche `main` met la page à jour. Vercel lance d'abord les contrôles : **s'il y a un écart, l'ancienne version reste en ligne**.

## Tes données

La page en ligne et le fichier `resource.html` ont chacun leur propre saisie. Pour passer de l'un à l'autre :

1. sur l'ancienne page, **Télécharger une copie** ;
2. sur la nouvelle, **Restaurer une copie**.

Il n'y a pas de synchronisation entre un téléphone et un ordinateur.
