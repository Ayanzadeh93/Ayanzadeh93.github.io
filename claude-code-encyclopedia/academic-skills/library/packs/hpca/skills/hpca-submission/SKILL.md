---
name: hpca-submission
description: Use when auditing an HPCA PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# HPCA submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference
Template: https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference

HPCA 2027 main-track page: papers are at most 11 pages of single-spaced two-column text, not including references. US Letter. Body 10pt Times. Leading at least 12pt. No page limit on references, and references must list every author. Do not write et al. The 2026 camera-ready instructions were a different year and allowed a different published length. Do not use that length as the 2027 submission cap. Camera-ready for 2027 was marked TBA on the page used here.

## Build from the kit

Use the HPCA 2027 LaTeX template linked from that track page. Replace the placeholder with the submission number. Do not change the stated margins: 0.7 inch left and right, 0.7 inch top, 1 inch bottom, in the 2027 formatting table.

## What this call adds

The 2027 page listed a separate abstract registration and a revision window. Those dates are a snapshot. A revision is not permission to submit a different architecture. Papers are judged on their own merits. The page said there is no target acceptance rate. Do not pad the paper to 11 pages.

## Anonymity

Follow the anonymity rule on the current HPCA call. Remove names and identifying repository URLs from the review PDF if that call requires anonymity.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `hpca-topic-selection` for the category before you treat a name as a leak.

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
[HPCA submission] yes/no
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
