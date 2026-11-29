---
name: iros-submission
description: Use when auditing an IROS PDF before PaperPlaza upload. Checks the 8-page cap including references, the 6 MB cap, the official template, and double-anonymous review. Does not write the paper or the video.
---

# IROS submission

Run this on the built paper. Venue choice is `iros-topic-selection`. The optional video is `iros-supplementary`.

Call: https://2026.ieee-iros.org/contribute/call-for-papers/

IROS 2026 snapshot: up to 8 pages, US letter, and the count includes references, appendices, and the rest. There is no paid extra page. This replaced the old 6+2 model. PDF, English, at most 6 MB, through PaperPlaza. Do not use an unofficial site that reuses the IROS name.

## Build from the kit

Use the template linked from that year's IROS page. Do not edit margins or fonts to recover a page. The review is double-anonymous. Remove author names and affiliations. The call suggests the LaTeX `censor` package. Follow the IEEE RAS double-anonymous rules linked from the call. Do not leave the censor package on for the camera-ready.

Paper deadline in that snapshot: 2 March 2026. Modifications, not new submissions, through 5 March. Confirm both before you rely on them.

## Mechanical sweep

Run this from the paper directory. `paper.pdf` is the file you will upload.

```bash
pdftotext -q paper.pdf - | awk 'END { print NR " text-lines" }'
pdftotext -q paper.pdf - | grep -nEi \
  'github\.com|gitlab\.com|drive\.google|dropbox\.com|our (prior|previous) (work|paper)|\\b(university|institute)\\b' \
  || true
pdfinfo paper.pdf | grep -E '^Author:|^Pages:' || true
ls -l paper.pdf
```

`pdfinfo` pages must be 8 or fewer while the 2026 rule stands. A file over 6 MB is a blocker even if the page count is legal. Line numbers from `pdftotext` are extracted-text lines, not PDF pages.

## Desk-reject table

| Finding | Result | Fix |
|---|---|---|
| More than 8 pages, including references, while that rule stands | The paper does not meet the call | Cut. Do not buy a page. The 2026 call says you cannot |
| File over 6 MB | Upload failure | Compress figures. Do not change the template |
| Names, affiliations, or a lab URL left in the PDF | Anonymity failure | Redact and re-export. Check the Author metadata |
| Template from ICRA, CVPR, or an unofficial IROS site | Format failure | Rebuild from the official kit |
| A new submission after the modification-only cutoff | Missed deadline | Do not open a new PaperPlaza record |
| Simulation described as a robot result | The claim is false | Relabel it before upload |

## Output

```text
[IROS submission] ready / blocked
[Pages] <count> of 8, references included
[File size] <MB> of 6
[Template] official / wrong
[Anonymity sweep] clean / hits
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- The page cap, and that references still count.
- The file-size cap and PaperPlaza.
- The RAS anonymity rule and whether `censor` is still the suggested tool.
- Paper, modification, and video deadlines with timezones.
- https://2026.ieee-iros.org/contribute/call-for-papers/
