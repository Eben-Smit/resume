# Eben Smit — Resume Site

A static, no-build resume site. All content lives in `data/resume.json`; the HTML/CSS/JS
just render it. There is nothing to compile — edit the JSON, commit, push, done.

## Updating content

Open `data/resume.json` and edit the relevant section:

- `meta` — name, tagline, location, contact email, link to the PDF file
- `stats` — the four headline numbers under the header
- `profile.short` / `profile.full` — the summary shown by default and the expandable full text
- `skillCategories` — the four skill columns
- `programmes` — the case-study cards (title, value, team size, one-paragraph summary)
- `career` — the timeline entries (period, role, org, summary, expandable highlights)
- `functionalExperience`, `education`, `certifications` — straightforward lists

No HTML editing needed for routine updates — just the JSON.

## Running locally

```
python3 -m http.server 8000
```

then open http://localhost:8000

## Publishing (GitHub Pages)

This repo is a **project repo** (`github.com/Eben-Smit/resume`), so the published site
lives at `https://eben-smit.github.io/resume/`. All paths in this project are relative,
so no base-path changes are needed.

1. Push this content to `main`:
   ```
   git add -A
   git commit -m "Build resume site"
   git push origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
3. GitHub will publish to `https://eben-smit.github.io/resume/` within a minute or two.

## Adding the downloadable PDF

Drop a file named `resume-eben-smit.pdf` in the repo root (same folder as `index.html`).
The "Download PDF" button in the header already points at it.

## Before going live — check these

- `meta.contact.email` — confirm you want this address public, and add `linkedin`/`phone` if wanted
- Add the actual PDF file
- Skim `data/resume.json` for anything you want trimmed, reworded, or added — this was
  built directly from your two PowerPoint decks, so double-check figures and dates
