# MasjidWorks — Les outils libres des mosquées

Site vitrine qui présente les logiciels open source pour gérer les mosquées
(MAWAQIT, Qalamio, Amana… et les projets à venir).

## Ouvrir le site en local

Double-cliquez sur `index.html`. C'est tout : pas d'installation, pas de compilation.

## Modifier le contenu → `assets/js/config.js`

Tout se règle dans ce seul fichier :

| Je veux…                                   | Je modifie…                                                  |
|--------------------------------------------|--------------------------------------------------------------|
| mettre le lien de Qalamio / Amana          | le champ `url: ''` du projet → `url: 'https://…'`            |
| ajouter un projet                          | copier un bloc `{ … }` dans `projets` et changer les valeurs |
| passer un projet de « test » à « dispo »   | `statut: 'disponible'`                                       |
| ajouter une mosquée test                   | ajouter un bloc dans `mosqueesTest` (compteur et jauge suivent) |
| recevoir les demandes par email            | `contactEmail: 'contact@…'`                                  |
| afficher le logo de Saint-Omer             | déposer l'image dans `assets/img/` puis `logo: 'assets/img/logo.png'` |
| lien vers le code (GitHub…)                | `codeSource` (global) ou `source` (par projet)               |

Statuts possibles : `disponible`, `test`, `preparation`, `idee`.
Icônes : `clock`, `book`, `building`, `heart`, `users`, `calendar`, `megaphone`, `box`.

Dès qu'un projet a une `url`, tous ses boutons (carte, pied de page, orbite…) mènent directement à l'outil.
Sans `url`, ils ouvrent une fiche « bientôt disponible ».

> Les projets « Dons & collectes », « Bénévoles » et « Événements » sont des **exemples** :
> renommez-les ou supprimez-les selon vos vrais projets en cours.

## Mettre en ligne (gratuit)

Le site est 100 % statique : il suffit d'envoyer le dossier.

- **Netlify Drop** : glissez le dossier `masjidworks` sur https://app.netlify.com/drop
- **Vercel** : `npx vercel` dans le dossier
- **GitHub Pages** : poussez le dossier dans un dépôt → Settings → Pages
- **Cloudflare Pages** : « Upload assets » avec le dossier

Nom de domaine suggéré : `masjidworks.org` / `masjidworks.fr` (disponibilité à vérifier chez un registraire).

## Structure

```
index.html              la page
assets/css/style.css    le style
assets/js/config.js     ← LE fichier à modifier
assets/js/main.js       le comportement (pas besoin d'y toucher)
assets/img/             favicon, logos
```
