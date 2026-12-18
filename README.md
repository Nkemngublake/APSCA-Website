# APSCA website

Website of APSCA (Action pour la Promotion de la Santé au Cameroun). Static site built with Vite and plain JavaScript.

## Edit content

- Projects and job offers: `src/data.js`
- Page text: `index.html`
- Styles: `src/style.css`, `src/projects.css`, `src/recruitment.css`
- Images: `public/images/` (WebP, about 900 to 1400 px wide, under 150 KB each)
- Original photos kept for reference (not published): `source-photos/`

## Run locally

```
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

## Publishing

The site is hosted on Vercel and linked to this GitHub repository.
Every branch gets a preview link. Changes go live only when merged into `main`.
