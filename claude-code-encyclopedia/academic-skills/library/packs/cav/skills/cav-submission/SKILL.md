---
name: cav-submission
description: Use when auditing a CAV PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# CAV submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: http://conferences.i-cav.org/2026/cfp/
Template: http://conferences.i-cav.org/2026/cfp/

CAV 2026 call: regular papers 18 pages maximum, LNCS, anonymized. Short tool papers, short application papers, and industrial reports are 10 pages maximum. Limits exclude references and appendices. Reviewers need not read the appendix. Camera-ready regular papers may go to 20 pages, excluding the bibliography and the data-availability statement. Tool and application camera-ready papers may go to 12.

## Build from the kit

Springer LNCS. One PDF. Mark the appendix clearly. Do not change the LNCS class to recover space. Follow the AI-authorship note on the current CAV page. Do not paste that note into the paper.

## What this call adds

CAV 2026 described a two-stage review: two reviews first, then two more, or an early reject. Artifact evaluation is invited after acceptance and is not required. Simultaneous submission to another conference with proceedings is not allowed. Tool papers and industrial reports are not anonymized. Regular and application papers are.

## Anonymity

Anonymize regular papers and short application papers. Do not anonymize tool papers or industrial reports. Mixing the two is a formatting error, not a style choice.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `cav-topic-selection` for the category before you treat a name as a leak.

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
[CAV submission] yes/no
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
