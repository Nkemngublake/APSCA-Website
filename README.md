# Site web d’APSCA

Site d’APSCA, Action pour la Promotion de la Santé au Cameroun. Construit avec [Astro](https://astro.build) : un site statique, rapide sur mobile, sans base de données.

## Publier un article

Les articles sont des fichiers texte (Markdown), un par article :

- Actualités (activités d’APSCA) : `src/content/actualites/`
- Conseils santé : `src/content/conseils/`

Pour ajouter un article, copiez un fichier existant, renommez-le (le nom du fichier devient l’adresse de la page) et modifiez l’en-tête :

```
---
title: "Titre de l’article"
date: 2026-12-18
summary: "Une ou deux phrases qui résument l’article."
topic: "Choléra"          # mot affiché sur la vignette quand il n’y a pas de photo
color: eau                # indigo, eau, rose, vert ou ocre
image: /images/actualites/mon-image.webp   # facultatif
imageAlt: "Description de la photo"         # obligatoire si image
place: "Garoua, région du Nord"             # facultatif
draft: true               # true = non publié
---
```

Puis écrivez le texte en dessous. Les photos vont dans `public/images/actualites/` (format WebP, environ 1600 px de large, moins de 300 Ko).

Règles : aucun chiffre sans source, accord écrit des personnes photographiées, visages des mineurs floutés sauf accord des parents.

**Toute photo publiée porte le logo APSCA** (badge blanc en bas à droite). Préparez les photos avec le script fourni, qui les redimensionne, ajoute le logo et les convertit en WebP :

```
pip install pillow
python3 tools/brand_photos.py public/images/actualites --prefix nom-de-l-activite photo1.jpg photo2.jpg
```

## Annoncer un événement ou un webinaire

Copiez `src/content/evenements/_modele-webinaire.md`, renommez-le (par exemple `2027-01-webinaire-donnees-vih.md`), remplissez la date et l’heure (heure du Cameroun, `+01:00`), le lien d’inscription, et mettez `draft: false`. L’événement apparaît sur l’accueil et sur /evenements, avec un bouton « Ajouter à mon agenda ». Après l’événement, ajoutez `recording:` avec le lien du replay.

## Ce qui ne doit jamais apparaître sur le site

Aucune note de production ou remarque interne ne doit être visible : retouche ou floutage des photos, images générées, mentions « aperçu », « brouillon », « à compléter », etc. Ces informations restent dans les fichiers de travail.

`npm run build` vérifie automatiquement toutes les pages après la construction et bloque la mise en ligne si un de ces mots apparaît (liste dans `tools/check_text.mjs`). Les noms des fichiers d’images doivent aussi rester neutres (par exemple `tuberculose.webp`, pas `tuberculose-ia.webp`).

## Autres contenus

- Coordonnées, réseaux sociaux, objectifs et projets : `src/data/site.ts`
- Pages : `src/pages/`
- Couleurs et typographie : `src/styles/global.css`

## Travailler en local

```
npm install
npm run dev      # aperçu sur http://localhost:4321
npm run build    # site final dans dist/
```

## Mise en ligne

Hébergé sur Vercel, relié à ce dépôt GitHub. Chaque branche reçoit un lien d’aperçu. Le site public change seulement quand une modification arrive sur la branche `main`.

## Version anglaise

Le site existe en français (à la racine) et en anglais (sous /en/).

- Chaque article a deux fichiers portant le même nom : `src/content/actualites/mon-article.md` (français) et `src/content/en/actualites/mon-article.md` (anglais). Même chose pour les conseils santé dans `src/content/en/conseils/`. Les photos sont partagées.
- Les textes des pages sont écrits dans les deux langues, sous la forme `t('texte français', 'English text')`.
- Les menus, services, projets et objectifs ont leur version anglaise dans `src/data/site.ts`.
- Le bouton FR | EN en haut de chaque page mène à la même page dans l’autre langue.
