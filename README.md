# Aydin Ayanzadeh — personal academic site

Source for <https://www.ayanzadeh.com>: the site of Aydin Ayanzadeh, Ph.D. student in Computer Science at
the University of Maryland, Baltimore County.

Static HTML, CSS and vanilla JavaScript, served as committed files by GitHub Pages. There is no framework
and nothing to compile at deploy time. A small Python script generates the pages that would otherwise
repeat the same bibliography by hand.

## What is where

```
├── index.html                  Homepage (hand-written, with generated regions)
├── publications.html           Publication library            ← generated
├── cv.html                     Web curriculum vitae           ← generated
├── <paper-id>/index.html       One page per publication       ← generated
├── contact.html, blog.html, blog/<slug>/, 404.html         hand-written, generated header/footer
├── accessibility.html, feed.xml                              ← generated
├── data/
│   ├── publications.json       Every publication — the single source of truth
│   ├── news.json               Hand-written news items
│   ├── profile.json            Education, experience, teaching, service, honours
│   ├── site.json               Name, links, navigation, "last updated" date
│   └── projects.json           Projects hub data (separate system, see below)
├── assets/
│   ├── figures/                Redrawn SVG figures inlined into paper pages
│   ├── og/                     1200×630 social preview cards, one per paper
│   ├── publications.bib        All BibTeX entries              ← generated
│   └── slides/
├── css/site.css                Design system for everything except Projects
├── js/
│   ├── theme-init.js           Applies the saved colour scheme before first paint
│   ├── site.js                 Menu, theme toggle, scroll spy, forms, figure zoom…
│   ├── components/             <pub-library>, <cite-dialog>, entry point index.js
│   └── lib/                    Pure helpers: citations, search, dom, pub-data
├── fonts/                      Self-hosted Newsreader and Atkinson Hyperlegible
├── scripts/
│   ├── build_site.py           The generator (no dependencies)
│   ├── build_academic_skills.py  The academic skills finder's generator and mirror import
│   ├── fetch_figures.py        Saves hot-linked paper figures into assets/figures/
│   ├── check_profiles.py       Compares the publication list with DBLP and ORCID
│   └── make_social_cards.js    Optional: renders assets/og/*.png with Playwright
├── tests/
│   ├── validate_publications.py  Data schema + internal link check (CI)
│   ├── validate_content.py       Projects data + route contracts (CI)
│   ├── validate_academic_skills.py  Academic skills finder (CI, through validate_content.py)
│   ├── academic_skills.test.mjs  Finder search, filters, install commands, Markdown (Node)
│   ├── fixtures/academic_venues.tsv  Ranks read again from the sources, for the tests
│   ├── smoke.js                  Optional browser smoke test (Playwright)
│   └── academic_skills_smoke.js  Optional browser smoke test of the finder (Playwright)
└── sitemap.xml                 In-scope URLs regenerated; Projects entries kept as written
```

### The encyclopedia and its academic skills finder

`claude-code-encyclopedia/` is the live encyclopedia. Under it, `academic-skills/` is a finder for agent skills by
conference, CORE rank, CCF class, field and paper stage.

```
claude-code-encyclopedia/academic-skills/
├── library/                 Byte-for-byte mirror of awesome-academic-skills, same folders. Never edit here.
├── data/venues.json         Hand-kept: names, aliases, fields, and every rank with its source
├── data/stages.json         Hand-kept: the paper stages and the words people search for
├── data/index.json          What the finder loads first                   ← generated
├── data/index-N.json        The venues and the skills, in parts           ← generated
├── data/deadlines.json      Fallback copy of the deadlines (the live file is on the deadlines-data branch)
├── data/encyclopedia.json   The short venue list the encyclopedia loads   ← generated
├── data/SOURCE.json         Upstream commit and checksum of the mirror    ← generated
├── index.html               The finder (hand-written, with generated regions)
├── venues/<id>/             One static page per venue                     ← generated
└── assets/                  core.js (search), load.js, markdown.js, ui.js, app.js, finder.css
```

Edit a skill in [awesome-academic-skills](https://github.com/Ayanzadeh93/awesome-academic-skills), then re-mirror it:

```bash
python scripts/build_academic_skills.py --import ../awesome-academic-skills --ref main
python tests/validate_academic_skills.py
```

Conference deadlines come from `scripts/deadlines/update.py`, run every six hours by
`.github/workflows/update-deadlines.yml`. It reads CCFDDL and Hugging Face AI Deadlines (both MIT), looks each date up
on the conference's own page, and publishes to the `deadlines-data` branch. Map a venue by hand in
`scripts/deadlines/map.json`. To refresh the fallback copy:

```bash
uv run --script scripts/deadlines/update.py --out /tmp/deadlines
cp /tmp/deadlines/deadlines.json claude-code-encyclopedia/academic-skills/data/
```

A new venue also needs an entry in `data/venues.json` and a line in `tests/fixtures/academic_venues.tsv`. Take the
CORE rank from the [CORE portal](https://portal.core.edu.au/conf-ranks/) and the CCF class from the PDF on
[ccf.org.cn](https://www.ccf.org.cn/Academic_Evaluation/By_category/), not from the category pages there: on
28 November 2026 those still showed an older edition. Read the two files separately: the tests fail when they
disagree, or when a rank differs from the one in the pack's README. The build refuses a pack that is missing from
`venues.json`.

Optional fields in `venues.json`: `site` (the button's address when the README's call address is a society home
page or has moved), `lead` (the venue page's first sentence, when the README's own is wrong or internal), `tile`
(a shorter label for the table), `words` (extra search words, such as `a11y`) and `lostHost` (a domain the
conference no longer owns: never linked, and called out wherever the mirrored files name it). `aliases` are search words. A
venue page shows them as "Search also finds it as", because many are journals or societies rather than other names.

CI's path filter in `.github/workflows/content-validation.yml` does not yet list `claude-code-encyclopedia/**` or
`scripts/build_academic_skills.py`. Until it does, a change that touches only the finder skips CI, so run the
commands above before you push. Adding both paths to the `pull_request` and `push` lists fixes it.

### The Projects section is a separate system

`projects/`, `css/style.css`, `css/refresh.css`, `css/project.css`, `css/projects-data.css`, `js/main.js`,
`js/project-detail.js`, `js/projects-index.js`, `js/lib/project-data.js` and `data/projects.json` belong to
the Projects pages. Nothing in `css/site.css`, `js/site.js` or `scripts/build_site.py` reads or changes
them. The homepage still loads the legacy stylesheets and `main.js` for one reason: its *Research Projects*
and *Selected Projects* sections are rendered exactly as before. Every rule in `css/site.css` is scoped to
`.ds` / `.ds-root` or to class names that do not exist in the legacy sheets, so the two systems cannot
affect each other.

## Everyday tasks

Run the site locally (ES modules do not load from `file://`):

```bash
python3 -m http.server 8765      # then open http://localhost:8765
```

### Add or edit a publication

1. Edit `data/publications.json`. Copy an existing entry; the fields are:

   | Field | Notes |
   |-------|-------|
   | `id` | URL slug. With a `page` block the paper page is `/<id>/`. Keep it stable. |
   | `title`, `title_lead` | `title_lead` is the opening phrase shown in the accent colour; it must be the start of `title`. |
   | `authors` | Display names in order, diacritics included. |
   | `type` | `article`, `inproceedings`, `incollection` or `preprint`. |
   | `status` | `published`, `accepted`, `under-review` or `preprint`. |
   | `venue`, `venue_short`, `venue_line` | Container title for citations, the short label, and the full human-readable line. |
   | `volume`, `number`, `pages`, `publisher`, `doi`, `arxiv` | Optional. Verify a DOI at `https://doi.org/<doi>` before adding it. |
   | `topic` | One of the ids under `topics` — the research thread it belongs to. |
   | `selected` | `true` to feature it on the homepage. |
   | `summary` | One sentence, shown in lists and used for search. |
   | `links` | Optional `pdf`, `publisher`, `code`, `slides`, `book`. Only real links: nothing is rendered for a missing one. |
   | `bibtex` | The curated entry, used verbatim everywhere. |
   | `page` | Paper-page content: `description`, `abstract` (paragraphs), optional `figures`, `notes`, `method`, `resources`. Omit it and set `external_page` for a paper hosted elsewhere. |

2. Regenerate and check:

   ```bash
   python scripts/build_site.py              # writes the pages, library, .bib and sitemap
   python tests/validate_publications.py     # schema, identifiers, every internal link
   ```

3. Optional: `node scripts/make_social_cards.js` (with the local server running) to draw the paper's
   social preview card, then run the build again.

The library, the homepage's *Selected publications*, the research-threads chart, the news list, the
paper page with its Google Scholar tags and `ScholarlyArticle` JSON-LD, `assets/publications.bib` and
`sitemap.xml` all follow from that one edit. A paper from the last two calendar years also appears under
*News* automatically.

### Housekeeping scripts

- `python scripts/fetch_figures.py` saves the paper figures still loaded from arxiv.org into `assets/figures/` and points the data at the copies. Check each paper's licence before committing them.
- `python scripts/check_profiles.py` lists papers that DBLP or ORCID know about and the site does not, and the reverse.

### Other content

- **News**: add an item to `data/news.json`, rebuild.
- **Education, experience, teaching, reviewing, awards, memberships**: `data/profile.json`, rebuild. The homepage sections and `cv.html` both follow.
- **Profile links, navigation, contact details, toolkit**: `data/site.json`, rebuild. Bump `updated` when content changes; it drives the footer date and the sitemap.
- **Homepage text** (research statement, interests, the floor-plan illustration): edit `index.html` directly, outside the `<!-- build:… -->` regions.
- **Toolkit logos**: `assets/icons/tech.svg` (Simple Icons, CC0); add a symbol and reference its id from `data/site.json`.
- **CV**: the web CV is generated; replace `Aydin_Ayanzadeh_CV__final.pdf` for the PDF.

Never edit inside a `<!-- build:NAME -->` … `<!-- /build:NAME -->` region, a paper page,
`publications.html` or `cv.html` by hand: the next build overwrites it, and CI fails when generated files are stale
(`python scripts/build_site.py --check`).

## Design system

`.stitch/DESIGN.md` describes the design system in words: palette with roles, type hierarchy, components, layout and the patterns the site avoids. It was written with the `extract-design-md` skill and audited with `taste-design`, both from [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) and installed in `.claude/skills/` (see the README there).

`css/site.css` holds the tokens (colour, type, spacing), light and dark themes, and every component. The
typefaces are Newsreader for titles and long-form reading and Atkinson Hyperlegible, a face designed for
low-vision readers, for everything else; both are self-hosted. Icons are a small inline SVG sprite.

Principles the code holds to:

- **Progressive enhancement.** All content is in the HTML. Search, filters, the cite dialog and copy
  buttons ship `hidden` and are revealed by the script that powers them, so there is never a control
  that does nothing.
- **No inline scripts.** Pages that use only `site.css` run under `script-src 'self'`.
- **Accessibility.** One `<h1>` per page, labelled landmarks, visible focus, `prefers-reduced-motion`
  respected, AA contrast in both themes, and 3:1 boundaries on form controls.
- **Honest metadata.** Buttons appear only for resources that exist. Remote figures that fail to load
  degrade to a note instead of a broken image.

## Tests

| Command | What it covers |
|---------|----------------|
| `python tests/validate_publications.py` | Data schema, DOI/arXiv/BibTeX shape, local files, every internal link and anchor on in-scope pages |
| `python tests/validate_publications.py --self-test` | Proves each validation rule can fail |
| `python scripts/build_site.py --check` | Generated files match the data |
| `python tests/validate_content.py` | Projects data and route contracts |
| `python tests/check_budgets.py` | Byte budgets for pages, styles, scripts, fonts and images |
| `python tests/validate_academic_skills.py` | Academic skills: CORE and CCF values against a second reading of the sources, mirror checksum, generated pages, links and, with Node 20 or later, search, filters, install commands and the Markdown reader. `--self-test` proves the checks can fail. `validate_content.py` runs both |
| `node tests/smoke.js` | Optional, needs Playwright: loads all in-scope pages at two widths, fails on console errors or overflow, and drives the interactive features |
| `node tests/academic_skills_smoke.js` | Optional, needs Playwright: drives the finder and its encyclopedia rows from 320 to 1920 pixels wide, with and without JavaScript |

The first five run in GitHub Actions on every pull request and push to `main`.

## Deployment

Push to `main`; GitHub Pages serves the repository root. See `DEPLOYMENT.md` for the custom domain.

## License

© 2026 Aydin Ayanzadeh. All rights reserved.
