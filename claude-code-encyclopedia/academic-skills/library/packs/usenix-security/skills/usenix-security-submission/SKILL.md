---
name: usenix-security-submission
description: Use when auditing a USENIX Security PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# USENIX Security submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://www.usenix.org/
Template: https://www.usenix.org/

No USENIX Security page limit is stored. Open the current call. Do not reuse a number from USENIX Security's sibling venues. Template and anonymity are whatever the current USENIX Security call names. Sibling conferences in this list are IEEE S&P, CCS, or NDSS.

## Build from the kit

Use only the template named on this year's USENIX Security page. Do not edit the class file to gain space. Do not submit a PDF built for IEEE S&P.

## What this call adds

Open the current USENIX Security call before you rely on a track list, a rebuttal, or a desk-reject rule. Nothing in this skill invents one. If the call has several tracks, the cap and the review rules may differ. Pick the track first.

## Anonymity

Follow the anonymity rule on the current USENIX Security call. If it requires an anonymous PDF, remove names, affiliations, acknowledgements, and identifying URLs. If it does not, do not strip the authors.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `usenix-security-topic-selection` for the category before you treat a name as a leak.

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
[USENIX Security submission] yes/no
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
