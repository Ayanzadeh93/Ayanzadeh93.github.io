---
name: focs-submission
description: Use when auditing a FOCS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# FOCS submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://sanjeevkhanna.org/FOCS2026_CFP.html
Template: https://sanjeevkhanna.org/FOCS2026_CFP.html

FOCS 2026 call: there is no page limit. Authors are encouraged to submit the full version. Within the first ten pages after the title page, state the merits, the place in prior work, and the key ideas. Proofs must be in the submission so the main claims can be checked. Material other than the abstract, the references, and those first ten pages is read at the committee's discretion. Typeset in 11-point or larger, single column, single spaced, at least 1-inch margins, US Letter. Put references at the end. Confirm the year. This page is a chair's copy of the call, not the IEEE proceedings template.

## Build from the kit

One PDF. Do not use a two-column conference class for the submission. The 11-point single-column rule is the submission format in the 2026 call.

## What this call adds

The first ten pages are what you can count on a reviewer reading. A proof that exists only after page ten may be skipped. There is still no license to omit the proof.

## Anonymity

No anonymity rule is stored from the format section of this call. Read the rest of the current FOCS call before you remove or keep author names.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `focs-topic-selection` for the category before you treat a name as a leak.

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
[FOCS submission] yes/no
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
