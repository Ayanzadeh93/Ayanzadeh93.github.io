---
name: ccs-submission
description: Use when auditing a CCS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# CCS submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://www.sigsac.org/
Template: https://www.acm.org/publications/proceedings-template

No CCS page limit is stored. Open the current year's call before you count pages or tell anyone a paper is over length. Recent cycles have used the ACM sigconf template. Confirm that too. Do not import a USENIX Security or IEEE S&P cap.

## Build from the kit

Use only the template named on this year's CCS call. Do not edit the class file. If the call names ACM sigconf, use that, including the anonymous option if required.

## What this call adds

A security paper that hides the threat model in a supplement is not reviewable. The main PDF has to name the adversary and what was actually attacked or defended. No dual-submission rule is stored here. Read the current call.

## Anonymity

Treat the review copy as double-anonymous unless the current call says otherwise. Remove names, affiliations, acknowledgements, grant numbers, and identifying repository URLs.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `ccs-topic-selection` for the category before you treat a name as a leak.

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
[CCS submission] yes/no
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
