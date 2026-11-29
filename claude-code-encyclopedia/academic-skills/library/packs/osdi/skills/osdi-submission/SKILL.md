---
name: osdi-submission
description: Use when auditing an OSDI PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# OSDI submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://www.usenix.org/conference/osdi27/call-for-papers
Template: https://www.usenix.org/conference/osdi27/requirements-authors

OSDI 27 call: at most 12 single-spaced US Letter pages, including figures and tables, plus as many reference pages as you need. Not extra pages for an appendix. 10-point type on 12-point leading, Times or similar, two columns, text block 7 by 9 inches, columns 0.33 inches apart. Pages numbered. Figures readable in black and white. Papers that miss these rules are rejected without review, and the call says there is no extension to reformat. Accepted papers may use 14 pages plus references. Abstract registration is a separate deadline. Both deadlines are described as hard. Confirm the year.

## Build from the kit

Use the USENIX template the requirements page names. Do not squeeze the text block to fit a 13th page. Print a page and check the 7-by-9-inch block.

## What this call adds

There is no appendix loophole. If the result is not in the 12 pages, it is not in the paper. The requirements page repeats the same limit. Read both the call and the requirements page.

## Anonymity

Follow the anonymity rule on the current OSDI call. Remove names, acknowledgements, and identifying URLs if the review is double-anonymous. The systems field has used that rule in recent cycles. Confirm this year.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `osdi-topic-selection` for the category before you treat a name as a leak.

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
[OSDI submission] yes/no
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
