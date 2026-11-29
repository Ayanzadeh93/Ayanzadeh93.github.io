---
name: icaps-submission
description: Use when auditing an ICAPS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# ICAPS submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://icaps27.icaps-conference.org/calls/cfp/
Template: https://icaps27.icaps-conference.org/calls/cfp/

ICAPS 2027: long papers are 8 pages plus references. Short papers are 4 pages plus references. Use the AAAI-27 author kit, but use these page limits, not AAAI's 7-page rule. The AAAI reproducibility checklist is not required. A paper is over length if anything other than references and the optional ethical-impact statement appears on page 9 of a long paper or page 5 of a short paper. Over-length papers are rejected without review. Supplementary material is separate and does not count. Each author may be on at most 10 submissions, long and short and both tracks together. Confirm the year.

## Build from the kit

AAAI-27 style, anonymous. Do not load the AAAI checklist. Do not change margins. Say whether the paper is long or short on the form.

## What this call adds

Two tracks in the 2027 call: the main track and Planning Under a Different Name, both on EasyChair. Pick one. No simultaneous submission to another conference or journal during review. An appendix inside the PDF counts toward the page limit. A separate supplement does not.

## Anonymity

Double-blind. Remove names and affiliations. The ethical-impact statement, if you include one, must not identify the authors.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `icaps-topic-selection` for the category before you treat a name as a leak.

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
[ICAPS submission] yes/no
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
