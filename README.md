# Neyamul Islam — research portfolio

Static personal site built with React 18 and Vite 5. No CSS framework and no runtime
dependencies beyond React.

## Run locally

    npm install
    npm run dev

Open the printed URL (usually http://localhost:5173).

## Build

    npm run build     # output in dist/
    npm run preview   # serve the production build locally

## Deploy

Vercel: push the folder to GitHub, import the repo in Vercel, choose the Vite preset
(build `npm run build`, output `dist`). If the existing project `neyamul-islam` is already
linked to the repo, pushing to the main branch redeploys it.

Netlify: build command `npm run build`, publish directory `dist`, or drag `dist/` onto
app.netlify.com/drop.

The canonical URL and Open Graph image in `index.html` point to
https://neyamul-islam.vercel.app. Change them if the domain changes.

## Editing content

All text, links, papers and projects are in `src/data/content.js`. `src/App.jsx` only renders that file.

- Papers: `status_kind` is `published` (mint pill) or `presented` (grey pill).
- Data projects: `big` and `bigLabel` are the headline number; `aW` and `bW` are the two bar widths
  (percent strings). `live` and `repo` are the two links.
- Photo: `public/profile.webp` is a background-removed cutout. The glow, grid and fade around it are CSS
  in `src/styles.css` (`.portrait*`). The heat overlay is illustrative and labelled as such.
- CV: replace `public/resume.pdf` with your latest CV to update the Download CV button.
