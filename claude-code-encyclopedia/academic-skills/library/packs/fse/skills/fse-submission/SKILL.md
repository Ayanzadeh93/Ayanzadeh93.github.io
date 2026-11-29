---
name: fse-submission
description: Use when auditing an FSE PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# FSE submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://conf.researchr.org/track/fse-2026/fse-2026-how-to-submit
Template: https://www.acm.org/publications/proceedings-template

No FSE research-track page limit is stored. The 2026 how-to-submit page says each track has its own limit and its own site, and it points the research track at a separate call. Open that call before you count. Do not reuse the ICSE 10-page cap. Do not use an IACR LNCS template.

## Build from the kit

Use the ACM template the research-track call names. The how-to-submit page says the ACM styles changed and points authors at the ACM Primary Article Template. Do not edit the class file.

## What this call adds

Industry papers, tool demos, and research papers are different tracks with different sites. A research claim submitted to the industry track is the wrong desk. No dual-submission sentence is copied here. Read the current policy page.

## Anonymity

Follow the anonymity rule on the research-track call. Do not assume it matches ICSE until you have opened the page. Remove names if that call requires it.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `fse-topic-selection` for the category before you treat a name as a leak.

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
[FSE submission] yes/no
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
