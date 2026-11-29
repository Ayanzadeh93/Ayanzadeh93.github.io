---
name: crypto-submission
description: Use when auditing a CRYPTO PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper.
---

# CRYPTO submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author instructions: https://crypto.iacr.org/
Template: https://crypto.iacr.org/

No CRYPTO page limit is stored. Open the current IACR CRYPTO call. Do not reuse a Eurocrypt, CCS, or TCC cap from another year. The format has historically been Springer LNCS. Confirm that on the current page before you build.

## Build from the kit

Use the format named on this year's CRYPTO page. One PDF. Do not change the class file to recover space. Read the current anonymity rule before you decide whether names stay on.

## What this call adds

The main PDF has to contain the definition and the theorem. A proof may be long. The claim still has to be readable without a supplement. No response length is stored. No dual-submission sentence is stored. Read the current call for both.

## Anonymity

Follow the current CRYPTO anonymity rule. Do not leave author names in the review PDF if that call requires anonymity. Do not copy a CCS rule.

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

On a track that is not anonymous, an author name in the PDF is required, not a hit. Read `crypto-topic-selection` for the category before you treat a name as a leak.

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
[CRYPTO submission] yes/no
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
