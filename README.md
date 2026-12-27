# The Arcane Atlas — Sahil Gopani

A cinematic single-page Next.js portfolio, built for `https://cytormod.github.io/`.

## Develop or update

The editable App Router source, JavaScript data/logic and original artwork are in `source/`.

```bash
cd source
npm ci
npm run dev:next
```

Then open `http://localhost:3000`.

To regenerate the static site for GitHub Pages:

```bash
cd source
npm ci
npm run build
node scripts/export-pages.mjs
cd ..
git add -A
git commit -m "Update Arcane Atlas portfolio"
git push origin main
```

GitHub Pages should use `main` / `(root)` as its source. `.nojekyll` allows Next.js `_next/` assets to be served. The old `/projects/`, `/education/`, `/blog/` and `/contact/` routes redirect to the relevant single-page section, so existing links continue to work. No secrets or runtime backend are needed.

## Design and functionality
- Original generated Arcane Atlas artwork, preserved from the previous website, and the original generated treasure-hunter mascot.
- Click the roaming footer mascot to reveal a random article. Articles do not repeat until the current catalog is exhausted.
- All 19 articles and the project information from `cytormod/portfolio` are included. `source/app/journal-data.js` is the article/notes catalog; `source/app/portfolio-data.js` holds projects.
- Local BM25 retrieval (not an LLM), topic/search filters, timeline, direct email and the approved public résumé.
- CSS motion, parallax, particles and reduced-motion support.
