---
name: ec-submission
description: Use when auditing an EC PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# EC submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://ec26.sigecom.org/call-for-contributions-acm/papers/
Template: https://ec26.sigecom.org/call-for-contributions-acm/papers/

EC 2026 call: the body, excluding the title page and the bibliography, may be up to 18 pages. The title page holds the title, the submission number, and the abstract, and it may hold a table of contents. An appendix of any length is allowed for review only and is not published. Reviewers need not read it. EC 2026 is a snapshot. Confirm the next year's call.

## Build from the kit

Use the format linked from the current EC call. Submit once to learn the submission number, put that number on the title page, and revise. Do not put author names on that title page if the call's title page is the one described above.

## What this call adds

The 2026 call asked for abstracts by 2 February and full papers by 9 February, with decisions on 18 May. Those dates are a snapshot. The appendix will not appear in the published paper. A proof the claim needs has to be in the 18 pages, or you must accept that reviewers may skip it.

## Anonymity

The 2026 title page carries a submission number, not author names. Follow the current anonymity rule. Do not add affiliations to the title page to be helpful.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `ec-topic-selection` for the category before you treat a name as a leak.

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
[EC submission] yes/no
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
