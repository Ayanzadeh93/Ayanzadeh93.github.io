---
name: icalp-submission
description: Use when auditing an ICALP PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# ICALP submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://icalppodcspaa2026.cs.rhul.ac.uk/icalp-cfp
Template: https://icalppodcspaa2026.cs.rhul.ac.uk/icalp-cfp

ICALP 2026: there is no page limit. Submit the full version. The title page has the title, no author information, and an abstract. Within the first ten pages after the title page, present the merits, the contributions, and the key ideas. Proofs must be in the submission. Anything beyond the abstract, the references, and those ten pages is read at the committee's discretion. Single column, readable fonts such as 11-point, about 1-inch margins. Track A and Track B are separate HotCRP sites. Confirm the year.

## Build from the kit

One PDF, single column. Do not use a two-column proceedings class for the submission. Put no author names on the title page.

## What this call adds

No prior publication and no simultaneous submission to a conference or a journal. The call encourages a public full version on arXiv, HAL, or ECCC. Do not put the author names on the submitted title page just because the arXiv copy has them.

## Anonymity

Lightweight double-blind. The title page has no author information. Do not identify the authors in the PDF.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `icalp-topic-selection` for the category before you treat a name as a leak.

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
[ICALP submission] yes/no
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
