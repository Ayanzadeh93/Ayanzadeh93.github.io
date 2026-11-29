---
name: isca-submission
description: Use when auditing an ISCA PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# ISCA submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://iscaconf.org/isca2026/submit/guidelines.php
Template: https://iscaconf.org/isca2026/submit/guidelines.php

ISCA 2026 submission guidelines: a maximum of 11 pages of single-spaced two-column text, not including references. References are unlimited and must list every author. No et al. in the reference list. Other than references, all materials, including any appendix, must fit in the 11 pages. US Letter. The page gives the margins, 10pt Times body, and 12pt leading. Use the ISCA IEEE template. Confirm the year.

## Build from the kit

Use the ISCA 2026 IEEE template. Do not change IEEEtran.cls. The guidelines say it was not changed from the IEEE conference template. Put the submission number where the sample asks.

## What this call adds

The paper has to contain the result. An appendix is not extra room. If you are unsure about a prior-publication case, the page says to contact the program chairs. Do not guess.

## Anonymity

Follow the anonymity rule on the current ISCA page. Remove names and identifying URLs from the review PDF if anonymity is required. The reference list still has real author names, including your own, written in the third person in the text.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `isca-topic-selection` for the category before you treat a name as a leak.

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
[ISCA submission] yes/no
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
