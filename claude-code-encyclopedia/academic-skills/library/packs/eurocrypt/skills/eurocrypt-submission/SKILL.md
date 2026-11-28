---
name: eurocrypt-submission
description: Use when auditing a Eurocrypt PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# Eurocrypt submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://eurocrypt.iacr.org/2026/callforpapers.php
Template: https://eurocrypt.iacr.org/2026/papersubmission.php

Eurocrypt 2026: submissions are at most 27 pages in Springer LNCS format, including the title page and figures, excluding references. Use \documentclass{llncs} with default margins and fonts. Display page numbers. Supplementary material may follow the main body. Reviewers are not required to read it. The published version is at most 30 pages including references. Confirm the year.

## Build from the kit

Use an unmodified llncs class. Do not load a package that changes the font or the margins. The submission server asks for authors and hides that list from reviewers.

## What this call adds

The introduction has to summarize the contribution for a general cryptographic audience and discuss related work. A supplement does not make a 28-page body acceptable. In-person presentation by an author is required for accepted papers in the 2026 call.

## Anonymity

The author list is not visible to reviewers. Do not put names on the PDF. Do not leave an identifying URL in the supplement.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `eurocrypt-topic-selection` for the category before you treat a name as a leak.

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
[Eurocrypt submission] yes/no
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
