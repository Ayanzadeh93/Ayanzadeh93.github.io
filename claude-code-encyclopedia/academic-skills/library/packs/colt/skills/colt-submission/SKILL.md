---
name: colt-submission
description: Use when auditing a COLT PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# COLT submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://learningtheory.org/colt2026/cfp.html
Template: https://learningtheory.org/colt2026/cfp.html

COLT 2026 call: the main body is limited to 12 PMLR-formatted pages, excluding references. References and appendices have no page limit. Proofs required to substantiate the results must be in the submission. Reviewers judge the main paper first, so the 12 pages have to carry the argument. Confirm the year. COLT 2026 dates are a snapshot.

## Build from the kit

One PDF, PMLR format. Do not change the style to recover a line. Accepted papers go to PMLR unless the authors opt out in favor of a 1-page extended abstract that points at an open archival version of the reviewed paper.

## What this call adds

An appendix may hold a long proof. It may not be the only place the theorem is stated. The 2026 page has an anonymization section. Read it. No dual-submission sentence is copied here. Read the current call.

## Anonymity

Follow the anonymization section of the current COLT call. The 2026 page has that section. Remove names if it requires anonymity. Do not assume a CVPR rule.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `colt-topic-selection` for the category before you treat a name as a leak.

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
[COLT submission] yes/no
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
