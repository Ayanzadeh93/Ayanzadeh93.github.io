---
name: kdd-submission
description: Use when auditing a KDD PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# KDD submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://kdd2026.kdd.org/research-track-call-for-papers/
Template: https://www.acm.org/publications/proceedings-template

KDD 2026 research track: one PDF, ACM sigconf, anonymous, review. Eight content pages, then references and an optional appendix with no page limit. The first 8 pages must be self-contained. Reviewers are not required to read past them. Camera-ready is 12 pages of which 9 are content, so references and the appendix together are limited to 3 pages in the proceedings. A resubmission adds a one-page change summary as the first page. That page is not part of the 8. A longer summary is a violation. Confirm the year.

## Build from the kit

Use \documentclass[sigconf,anonymous,review]{acmart}. Do not edit the class. Do not hide content in the appendix.

## What this call adds

The same paper cannot be under review at another proceedings venue. A resubmission must be marked and must include the previous OpenReview forum id. The change summary is one page. Ethics material goes to the chairs and the ethics process the call names, not into a public author URL.

## Anonymity

Double-anonymous. The class option removes names. Do not put an identifying link in the appendix. Cite your own work in the third person.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `kdd-topic-selection` for the category before you treat a name as a leak.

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
[KDD submission] yes/no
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
