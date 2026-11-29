---
name: vldb-submission
description: Use when auditing a VLDB PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# VLDB submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://vldb.org/pvldb/volumes/19/submission
Template: https://vldb.org/pvldb/volumes/19/submission

PVLDB volume 19 research track, the page used here: regular research papers and experiment, analysis, and benchmark papers are up to 12 pages excluding references. Scalable data science papers are up to 8. Vision papers are up to 6. Appendices count. Only references may run past the cap, and they are unlimited. Submit in the camera-ready format. Non-regular papers add a category tag to the title, for example [Vision]. From November 2025 an author may submit at most two PVLDB papers in a month. Confirm the volume.

## Build from the kit

Use the PVLDB template for that volume. Do not use a SIGMOD class and call it close enough. Do not put an appendix after the references and hope it is free. It is not.

## What this call adds

The monthly cap is two papers per author. A third paper in the same month is over the stored rule. The category tag is part of the title for vision, experiment, and scalable-data-science papers. A missing tag hides the category from reviewers.

## Anonymity

Follow the anonymity rule on the current PVLDB page. Remove names if that page requires it. The title tag is not an author name.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `vldb-topic-selection` for the category before you treat a name as a leak.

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
[VLDB submission] yes/no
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
