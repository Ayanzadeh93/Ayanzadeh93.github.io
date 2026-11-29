---
name: aaai-submission
description: Use when auditing an AAAI PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# AAAI submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://aaai.org/conference/aaai/aaai-27/submission-instructions/
Template: https://aaai.org/conference/aaai/aaai-27/submission-instructions/

AAAI-27 snapshot: the main PDF may have up to 9 pages. Pages 8 and 9 are only for references, so the content cap is 7 pages, including figures, tables, and any ethical statement. US Letter, two columns, the AAAI author kit. Confirm this on the current instructions before you count.

## Build from the kit

Use the AAAI-27 kit. The submission example loads the style with the submission option so names stay off the page. Do not edit margins or fonts to recover a line. PDF only is required for review. Source files are required only if the paper is accepted.

## What this call adds

Complete the reproducibility checklist in the kit and upload it in the form field, not as a substitute for the paper. The checklist is separate from the 7 content pages. Do not change the abstract substantially between the abstract deadline and the paper deadline. The chairs may reject without review if you do. Authors may not be added after submission.

## Anonymity

Double-anonymous. Remove author and affiliation lines. Omit acknowledgements. An identifying grant or a public repository URL is the same leak.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `aaai-topic-selection` for the category before you treat a name as a leak.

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
[AAAI submission] yes/no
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
