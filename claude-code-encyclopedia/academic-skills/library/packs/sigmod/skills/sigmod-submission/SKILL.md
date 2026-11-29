---
name: sigmod-submission
description: Use when auditing a SIGMOD PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# SIGMOD submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://2027.sigmod.org/calls_papers_sigmod_research.shtml
Template: https://www.acm.org/publications/proceedings-template

SIGMOD 2027 research call: at most 12 pages, plus unlimited citation pages, ACM two-column sigconf, US Letter, PDF at most 10 MB. An appendix may be a separate PDF for essential review details such as a proof. Reviewers are not required to read it. It is not published. A long appendix of extra results will be ignored. Camera-ready is 13 pages excluding references, no appendix, then converted to the PACMMOD format. Double-anonymous. ORCID is required for every author at abstract time. Confirm the year.

## Build from the kit

Use the ACM sigconf sample the call names, version 2e in that snapshot. Do not edit the class. The appendix is a second file, not page 13 of the paper.

## What this call adds

The paper must stand without the appendix. Do not put a second round of experiments there. ORCID missing at abstract time is an incomplete submission under the stored rule.

## Anonymity

Double-anonymous. Remove names and identifying URLs. The appendix file is also anonymous. Cite your own work in the third person.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `sigmod-topic-selection` for the category before you treat a name as a leak.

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
[SIGMOD submission] yes/no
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
