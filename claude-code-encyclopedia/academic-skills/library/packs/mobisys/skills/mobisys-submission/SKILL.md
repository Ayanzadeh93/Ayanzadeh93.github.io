---
name: mobisys-submission
description: Use when auditing a MobiSys manuscript and HotCRP form. Checks that names ARE present, 12 pages, column and line limits, title prefix, generated text, ethics certification, and typed conflicts. Does not edit prose.
---

# MobiSys submission

Run this on the final PDF. MobiSys differs from most systems venues in one way that tools get wrong: do not anonymize.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/ · Site: https://mobisys27.hotcrp.com/

## Rules, MobiSys 2027

- Names, affiliations, and contact information on the manuscript.
- PDF only. US letter. At most 12 numbered, single-spaced pages of main content.
- Font at least 10 points. Two columns, each 9.25 by 3.33 inches, 0.33 inches apart, at most 55 lines.
- LaTeX: `\documentclass[sigconf,10pt]{acmart}`. The author stays responsible for compliance.
- Emerging Ideas: title starts with `[Emerging Ideas]`, and the HotCRP checkbox is on.
- Generated text clearly identified. No hidden text for models.
- Ethics review certified when people or their non-public data are involved.

Papers that miss the formatting rules may be rejected without review.

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Pages|Page size)'                         # 612 x 792 pts is letter
pdftotext -l 1 "$F" - | head -25                                     # names must be here
pdftotext -l 1 "$F" - | grep -nEi 'anonymous|paper ?#|paper id|redacted|double.?blind' && echo "REMOVE"
grep -RnE 'documentclass.*(anonymous|review|sigplan|9pt)' --include='*.tex' . && echo "CHECK class options"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}')
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -nE '^(REFERENCES|References|A$|A +[A-Z])' | sed "s/^/page $p: /"; done
# Text a person cannot see. Read what prints; do not only count it.
pdftotext -layout "$F" - | grep -nEi 'ignore (all|previous)|as a reviewer|language model|positive review' || true
grep -RnE 'textcolor\{white\}|color\{white\}|fontsize\{[0-3]' --include='*.tex' . || true
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"'
```

Keep it in a file and run `bash sweep.sh`. A legitimate paper about language models matches some of these lines. Look, then decide.

## Lines and columns

Count lines in a full column of plain text on one page: 55 or fewer. Measure the column in a viewer. Template edits for space are the usual cause when it fails.

## Conflicts, by type

Mark every committee member, chairs included, with the type:

| Type | Window |
|---|---|
| Same organization | last 24 months, or expected in the next 12 |
| Co-author of anything | last 24, next 12 |
| Project or grant | last 24, next 12 |
| Advisor or advisee: BSc, MSc, PhD, postdoc host | always |
| Same research group or advisor | last 48 |
| Knows you wrote this, from any talk, visit, or chat | always |
| Family | always |
| Close friendship, business, others | explain to the chairs by email |

Working on the same topic, shared committees, or open-source work are not conflicts. Hiding one or inventing one returns the paper without reviews. The exposure row is the one people forget: a campus talk about this project last spring counts.

## Form

Title and abstract match the PDF. Authors complete: they cannot change after the paper deadline. Ethics certification answered by someone who has the document. Earlier-review summary uploaded if you want it, and not inside the PDF.

## Output

```text
[MobiSys submission] ready / blocked · track <paper / Emerging Ideas>
[Names, affiliations, contacts on page 1] yes/no
[Main content] <n> of 12 · lines <n> of 55 · smallest font <pt> · letter <yes/no>
[Generated text] identified / none · [Hidden text] none
[Ethics] certified by <document> / not applicable because <reason>
[Conflicts] <n> marked with types · exposure checked: yes/no
[Stored file] opened and compared: yes/no
```

## Reverify each cycle

- Single-blind status first. It changed in 2017 and again in 2026.
- Length, column, and line limits, and the conflict windows.
