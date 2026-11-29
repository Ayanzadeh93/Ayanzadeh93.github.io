---
name: icse-submission
description: Use when auditing an ICSE PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# ICSE submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://conf.researchr.org/track/icse-2026/icse-2026-research-track
Template: https://www.acm.org/publications/proceedings-template

ICSE 2026 research track: at most 10 pages of main text, including figures, tables, and appendices. Two more pages may contain only references. Use \documentclass[sigconf,review,anonymous]{acmart}. Accepted papers may take one extra page of main text at camera-ready. Confirm the year. Do not use the FSE limit. Do not use a fake ICSE that is not the IEEE/ACM software engineering conference.

## Build from the kit

ACM Primary Article Template. The review option adds line numbers. The anonymous option removes names. Do not edit the class file. Do not remove the ACM reference block to gain space.

## What this call adds

Double-anonymous. Omit names. Cite your own work in the third person. You may post a preprint, but do not write on it that the manuscript was submitted to ICSE. Do not write to individual program-committee members. The research track also points authors at the IEEE and ACM authorship policies, including their rules on generative tools. Read those policies. Do not paste them into the paper.

## Anonymity

No author names, no acknowledgements, no identifying grant, no repository URL that names the authors. The Author metadata field counts.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `icse-topic-selection` for the category before you treat a name as a leak.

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
[ICSE submission] yes/no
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
