---
name: acmmm-submission
description: Use when auditing an ACM Multimedia PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# ACM Multimedia submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://2026.acmmm.org/site/author-instructions.html
Template: https://www.acm.org/publications/proceedings-template

ACM Multimedia 2026 snapshot, main technical track: up to 8 pages plus 2 pages for references, ACM double column. Dataset papers are 6 pages plus 2 for references. Demo and video papers are 2 pages. Confirm the track. Do not apply the main-track cap to a dataset paper.

## Build from the kit

Use the ACM article template in the traditional double-column format. LaTeX uses the sigconf author-draft sample. Add concepts and keywords. Do not change the class file to recover space.

## What this call adds

A dataset paper must include a link to the dataset for review. Supplementary material for that track goes on the dataset website, not as extra PDF pages. The 2026 dataset page said not to submit more than six content pages. Out-of-scope papers may be desk-rejected.

## Anonymity

Follow the anonymity rule on the track you chose. Do not leave author names in a track that requires an anonymous PDF. Do not assume every track uses the same rule.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `acmmm-topic-selection` for the category before you treat a name as a leak.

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
[ACM Multimedia submission] yes/no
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
