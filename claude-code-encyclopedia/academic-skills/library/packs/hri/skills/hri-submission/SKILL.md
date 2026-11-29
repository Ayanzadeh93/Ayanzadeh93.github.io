---
name: hri-submission
description: Use when auditing an HRI PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# HRI submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://humanrobotinteraction.org/2026/full-papers/
Template: https://www.acm.org/publications/proceedings-template

HRI 2026 full papers: up to eight pages, including figures, excluding references, in ACM sigconf, double column, US Letter. Not the SIGCHI template. Submissions longer than eight content pages are desk-rejected and not reviewed. An abstract is required about a week before the paper. Five tracks: Theory and Methods, Design, Technical, Systems, and User Studies. Pick one main track and an optional second. Confirm the year.

## Build from the kit

Use acmart with the sigconf option. The Overleaf ACM starter often opens as manuscript,screen,review. Change it to sigconf. Do not edit margins to fit page 9.

## What this call adds

Appendices and supplementary files may not be used to get around the 8-page limit. Extra analysis and extra results do not belong in an appendix. The paper has to stand alone. Supplementary material is optional. A user study needs the ethics and consent account the call and the shared study-ethics skill require. Do not invent an IRB approval.

## Anonymity

Follow the anonymity rule on the current HRI full-paper page. A supplementary link must not identify the authors. Remove names, acknowledgements, and institution names if the call says the review is anonymous.

## Mechanical sweep

Run this from the paper directory. `paper.pdf` is the file you will upload. Hits are blockers except where a note says otherwise. Line numbers from `pdftotext` are extracted-text lines, not PDF page numbers. Count pages in a viewer. A text extraction cannot see the page cap.

```bash
pdftotext -q paper.pdf - | awk 'END { print NR " text-lines" }'
pdftotext -q paper.pdf - | grep -nEi \
  'github\.com|gitlab\.com|huggingface\.co|drive\.google|dropbox\.com|acknowledg|our (prior|previous) (work|paper)' \
  || true
pdfinfo paper.pdf | grep -E '^Author:' || true
grep -RIn --include='*.tex' --include='*.sty' -E \
  '\\(setlength|addtolength)\{ *\\(textheight|textwidth|columnsep|oddsidemargin)|\\enlargethispage' \
  . || true
```

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `hri-topic-selection` for the category before you treat a name as a leak.

## Desk-reject table

| Finding | Result | Fix |
|---|---|---|
| Over the current page cap, or the wrong track's cap | Rejected without review when the call says so | Cut. Do not change margins |
| Template or margins modified | Rejected without review when the call says so | Rebuild from a clean kit |
| Identity in an anonymous review PDF, the Author metadata, or a supplement | Anonymity failure | Strip it and re-export |
| A required checklist, statement, or submission number missing | Incomplete submission | Add the item this year's form names |
| Abstract changed substantially after the abstract deadline, where the call forbids it | Rejection without review when the call says so | Restore the submitted abstract |

## Output

```text
[HRI submission] yes/no
[Pages] <count> against <the cap you opened>
[Style file] unmodified / patched
[Sweep] clean / hits
[Required extra] checklist, statement, number, or none
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- The page cap for the track you are actually submitting to.
- Whether references, appendices, and ethical statements count.
- Anonymity rules for links and self-citation.
- A separate checklist, data-availability statement, or submission-number step.
- Author-addition and submission-count limits.
