# FM231 Review Notes

An interactive review site for **FM231 Strategies of Selling** (Prof. Aram Sim, Fall 2026), Weeks 8–12: read the 16 topics, practice them in six modes, then take a 20-question Final Check.

Built by Juha Kim as a personal study project for FM231 Strategies of Selling, taught by Prof. Aram Sim. Content based on course lectures and Futrell, *ABC's of Relationship Selling through Service* (13th ed.).

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page shell: header nav, `<main id="app">`, footer |
| `styles.css` | All styles (responsive 375px → 1440px, reduced-motion aware) |
| `content.js` | **All learning content**: selling process, weeks, 16 topics (blocks, takeaways, "Easy to confuse", flashcards) |
| `questions.js` | **All questions**: quiz, method, approach, smart, fab, objection, order |
| `app.js` | UI only: hash router, views, practice modes, Final Check, `localStorage` progress |

No frameworks, no build step, no external libraries.

## Run locally

Open `index.html` in a browser by double-clicking it. That's all — the scripts are plain `<script>` files, so it works from `file://`.

Or serve the folder (any static server):

```bash
cd fm231-selling-lab && python3 -m http.server 8231
```

Then open http://localhost:8231.

## Routes

`#/` Home · `#/learn` · `#/learn/week-8` · `#/learn/t16c` · `#/practice` · `#/practice/flashcards?week=9` · `#/practice/order-it?list=mental-steps` · `#/practice/method-matcher` · `#/practice/approach-picker` · `#/practice/smart-fab?tab=fab` · `#/practice/objection-dojo` · `#/final-check`

## Deploy

**GitHub Pages**
1. Push this folder to a GitHub repository (the files at the repository root).
2. Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`.

**Vercel**
1. Import the repository in Vercel (or run `vercel` in this folder).
2. Framework preset: *Other*. No build command, output directory `.`.

Hash routing means no server rewrites are needed on either host.

## Progress

Reviewed topics and best scores are saved in `localStorage` under `fm231-selling-lab:v1`. Every read and write is wrapped in `try/catch`; if storage is blocked, the site still works and shows a small notice in the footer.

## Editing content

- Add or edit a topic in `content.js` → it appears in Learn, the table of contents, and Flashcards.
- Add a question in `questions.js` using the shape documented at the top of the file. Quiz questions are picked up by the Final Check automatically (at least one per topic).
- Only use material from the course content for Weeks 8–12.
