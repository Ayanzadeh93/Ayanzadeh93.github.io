---
name: siggraph-topic-selection
description: Use when deciding whether SIGGRAPH is the right venue rather than SIGGRAPH Asia, Eurographics, and a vision conference if the claim is recognition rather than an image or a simulation. Stops if the claim belongs somewhere else.
---

# SIGGRAPH: topic selection

Claim test: The contribution is an image, a geometry method, a simulation, or a fabrication result that a graphics reviewer can see. A detection benchmark belongs at a vision conference. A hidden script in the PDF is rejected without review under the 2026 page. Confirm that rule.

If the claim fails, name the other venue and stop. Do not start a template.

Open the current call before acting on a number. If it disagrees with this file, follow the live page.

- https://s2026.siggraph.org/program/technical-papers/
- https://s2026.siggraph.org/technical-papers-submissions-faq/

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Using another venue's template or a stored cap from the wrong year | Desk reject or a wasted cycle | Rebuild from the call above |
| A claim this venue does not review | Early reject | Move it to SIGGRAPH Asia or the venue named in the topic test |
| Identity left in a review file the call says must be anonymous | Anonymity failure | Strip names, grants, and identifying URLs |

## Output

```text
[SIGGRAPH topic-selection] ready / blocked / not this stage
[Checked URL] <url or not opened>
[Blocker] <one line or none>
```

## Reverify each cycle

- SIGGRAPH 2026 conference and dual-track papers: at most 7 pages excluding references and figures-only pages. At most two figures-only pages after the references, figures and captions only, no tables. No appendix in the main document. Journal-only papers have no hard maximum. Confirm the track.
- SIGGRAPH technical papers use a rebuttal or a revision depending on the track. Read the current FAQ before drafting. Conference accepts may add one final page for authors, affiliations, copyright, and acknowledgements only.
- Talks and fast-forwards have their own timing. Confirm the session. Do not design a poster unless the track is a poster.
