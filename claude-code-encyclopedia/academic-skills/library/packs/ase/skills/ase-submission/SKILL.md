---
name: ase-submission
description: Use when auditing an ASE PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# ASE submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://conf.researchr.org/track/ase-2026/ase-2026-submission-instructions-and-policies
Template: https://www.acm.org/publications/proceedings-template

ASE 2026 instructions page, camera-ready research papers: 11 pages excluding references, plus 2 pages for the data-availability statement and references. That page does not state the submission cap in the text used here. Open the research-track tab before you count the review PDF. Do not treat 11 as the submission cap.

## Build from the kit

Use the ACM Primary Article Template, sigconf. Use the anonymous option when the track requires it. Do not edit the class file. A data-availability statement is required.

## What this call adds

The 2026 FAQ says the data-availability statement does not count toward the camera-ready page limit, and that for the submission version of the research track it had to sit inside the page limit. Put it after the conclusions in the review copy if that rule still applies. Point public materials at a DOI when you can. NIER camera-ready is 4 pages plus 2. Tools and datasets are a different length. Do not mix tracks.

## Anonymity

Use the anonymous ACM option if the track says so. Remove names, grant numbers, and repository URLs that identify the authors. The data-availability statement must not name the authors.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `ase-topic-selection` for the category before you treat a name as a leak.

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
[ASE submission] yes/no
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
