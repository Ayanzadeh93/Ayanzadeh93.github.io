---
name: asplos-submission
description: Use when auditing an ASPLOS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# ASPLOS submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://www.asplos-conference.org/asplos2026/cfp/
Template: https://www.asplos-conference.org/asplos2026/cfp/

ASPLOS 2026 call: full submissions must not exceed 11 pages of single-spaced two-column text on US Letter. The limit includes text, figures, tables, and footnotes. References and appendices are outside it. The paper must stand alone. Accepted papers and major revisions may use 2 more pages. ASPLOS 2027 has its own call. Confirm the year.

## Build from the kit

Use the mandatory ASPLOS LaTeX template. Number the pages. The 2026 call states a 1 inch top and bottom margin, 0.75 inch side margins, 10pt body, and figure fonts at least 8pt. Do not change them.

## What this call adds

Reviewers are not required to read the appendix or an external artifact. If the result is only there, it is not in the paper. The 2026 process included major revisions that may use the longer page limit. Do not start a revision until you are invited.

## Anonymity

Follow the anonymity rule on the current ASPLOS call. Remove names and identifying repository URLs from the review PDF if that call requires anonymity.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `asplos-topic-selection` for the category before you treat a name as a leak.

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
[ASPLOS submission] yes/no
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
