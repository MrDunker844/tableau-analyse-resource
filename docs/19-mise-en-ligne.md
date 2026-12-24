[← Sommaire](README.md)

# Mise en ligne

**Adresse de la page : [tableau-analyse-resource.vercel.app](https://tableau-analyse-resource.vercel.app)**

En ligne depuis le 24/12/2026. Elle s'ouvre aussi sur un téléphone.

| Service | Rôle |
|---|---|
| GitHub, dépôt privé `tableau-analyse-resource` | Garde le projet et son historique |
| Vercel | Met la page en ligne à partir de GitHub |

## Ce qui est en ligne

**Seulement la page.** La documentation, le CSV et les scripts restent dans le dépôt privé. L'adresse de la page est accessible à toute personne qui la connaît, mais ta saisie n'y est pas : elle reste dans ton navigateur.

## Mettre à jour la page en ligne

Chaque envoi sur la branche `main` met la page à jour. Vercel lance d'abord les contrôles : **s'il y a un écart, l'ancienne version reste en ligne**.

## Tes données

La page en ligne et le fichier `resource.html` ont chacun leur propre saisie. Pour passer de l'un à l'autre :

1. sur l'ancienne page, **Télécharger une copie** ;
2. sur la nouvelle, **Restaurer une copie**.

Il n'y a pas de synchronisation entre un téléphone et un ordinateur.

## Relier Vercel de nouveau

C'est déjà fait. À refaire seulement si le projet Vercel est supprimé :

1. Va sur [vercel.com/new](https://vercel.com/new), connecte-toi avec GitHub.
2. Dans **Import Git Repository**, choisis `tableau-analyse-resource`, puis **Import** et **Deploy**, sans changer de réglage.

| Problème | Solution |
|---|---|
| « A repository named … already exists » | Vercel essaie de créer un dépôt. Il faut importer celui qui existe, sans passer par un modèle |
| Le dépôt n'est pas dans la liste | Clique sur « Adjust GitHub App Permissions » et autorise ce dépôt |
