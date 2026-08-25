# Resume Site — Project Handoff (Visual Studio Code)

A static, no-build resume site for Eben Smit. This doc is everything you need to open the
project in VS Code and keep working on it.

## What this is

- **Stack**: plain HTML/CSS/JS. No framework, no build step, no `npm install`.
- **Content model**: all resume content lives in one file, `data/resume.json`. The
  HTML/JS are templates that render whatever is in that file. To update your resume,
  you edit JSON, not markup.
- **Hosting**: GitHub Pages, served directly from `main` — push and it's live.

## File structure

```
resume/
  index.html            Page structure only — no resume content in here
  css/style.css         All styling (light/dark aware, responsive)
  js/render.js          Reads data/resume.json and builds the page at load time
  data/resume.json       ALL resume content — the only file you edit for updates
  assets/favicon.svg     Site icon
  resume-eben-smit.pdf   (add this) downloadable PDF version — button already wired up
  README.md              Shorter quick-reference version of this doc
  HANDOFF.md             This file
```

## Opening in VS Code

1. Clone or pull the repo, then in a terminal:
   ```
   code /path/to/resume
   ```
   (or File → Open Folder in VS Code)
2. Recommended extensions (optional, not required to run anything):
   - **Live Server** (ritwickdey.liveserver) — right-click `index.html` → "Open with Live
     Server" for auto-reload while editing. This is the easiest way to preview changes.
   - **Prettier** — for consistent formatting if you start editing CSS/JS more.
3. No install step, no build step. There is nothing to `npm install` — this is
   intentional, so the project never rots waiting on a dependency upgrade.

## Running it locally without an extension

From the project root:
```
python3 -m http.server 8000
```
Then open `http://localhost:8000` in a browser. (Opening `index.html` directly via
`file://` will NOT work — the browser blocks the `fetch()` call that loads
`data/resume.json` under the file protocol. Always serve it, even locally.)

## Making changes

| You want to...                          | Edit this                              |
|------------------------------------------|-----------------------------------------|
| Change name, tagline, contact, PDF link  | `data/resume.json` → `meta`             |
| Change the 4 headline stats              | `data/resume.json` → `stats`            |
| Edit the summary / full profile text     | `data/resume.json` → `profile`          |
| Add/remove a skill                       | `data/resume.json` → `skillCategories`  |
| Add/edit a case-study card               | `data/resume.json` → `programmes`       |
| Edit the career timeline                 | `data/resume.json` → `career`           |
| Change layout, colors, spacing           | `css/style.css`                         |
| Change how content is rendered/behaves   | `js/render.js`                          |
| Change page sections/structure           | `index.html`                            |

For 95% of updates ("add a new project," "reword the profile," "update job title") you
only ever touch `data/resume.json` — no HTML/CSS knowledge needed.

## Publishing changes

```
git add -A
git commit -m "Describe what changed"
git push origin main
```
GitHub Pages redeploys automatically (Settings → Pages already configured to build from
`main` / root). Changes are usually live within a minute or two of the push.

## Outstanding items (from initial build)

- [ ] Confirm `meta.contact` — email is pre-filled, `linkedin` and `phone` are blank
- [ ] Add `resume-eben-smit.pdf` to the repo root (button is already wired to it)
- [ ] Double-check the IQbusiness end date — source decks disagree (2026 vs 2023)
- [ ] Skim `data/resume.json` for wording/figures — built directly from two PowerPoint
      decks that had some overlapping but slightly inconsistent numbers
