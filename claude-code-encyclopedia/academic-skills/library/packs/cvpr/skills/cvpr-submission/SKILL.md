---
name: cvpr-submission
description: Use when auditing a CVPR PDF in the last two weeks before upload. Checks the page cap, the unmodified style file, anonymity, OpenReview fields, and a text-layer sweep. Does not write the paper.
---

# CVPR submission

Run this on the built paper. Do not use it to choose the venue or to answer reviews.

Author guidelines: https://cvpr.thecvf.com/Conferences/2026/AuthorGuidelines
Style file: https://github.com/cvpr-org/author-kit

CVPR 2026 snapshot: 8 pages including figures and tables. Cited references may use extra pages. Review is double-blind, on OpenReview. Confirm every item under Reverify before you treat the snapshot as this year's rule.

## Build from the kit

Build from a clean checkout of that year's author kit. Do not edit the class file, margins, or fonts to recover space. Over-length and misformatted papers are rejected without review when the call says so. Confirm that sentence on the current page before you tell the user their PDF will be desk-rejected.

The OpenReview abstract field has to match the PDF abstract. Reviewers use it to bid. Draft subject areas, conflicts, and author order a day before the deadline. Author-order changes after the deadline are a chairs exception, not an edit.

If this year's form includes a compute or resource section, fill it from the ledger in `cvpr-reproducibility`. Leave unknown fields blank or use the form's opt-out. Do not invent hardware numbers.

## Mechanical sweep

Run this from the paper directory. `paper.pdf` is the file you will upload. Hits are blockers except where the note says otherwise. Line numbers from `pdftotext` are extracted-text lines, not PDF page numbers.

```bash
# Text layer. A handful of lines means the PDF is mostly images.
pdftotext -q paper.pdf - | awk 'END { print NR " text-lines" }'

# Links and identity phrases. Empty output is what you want.
pdftotext -q paper.pdf - | grep -nEi \
  'github\.com|gitlab\.com|huggingface\.co|drive\.google|dropbox\.com|tinyurl\.com|bit\.ly|acknowledg|our (prior|previous) (work|paper)' \
  || true

# Author metadata only. Creator and Producer are the TeX engine, not a leak.
pdfinfo paper.pdf | grep -E '^Author:' || true

# Margin edits in every tex source. A normal \vspace is not a hit.
grep -RIn --include='*.tex' --include='*.sty' -E \
  '\\(setlength|addtolength)\{ *\\(textheight|textwidth|columnsep|oddsidemargin)|\\enlargethispage' \
  . || true
```

Also count pages in a viewer. `pdftotext` cannot see the 8-page cap. Check that any page after the cap contains only references.

## Desk-reject table

| Finding | Result | Fix |
|---|---|---|
| Body past 8 pages, if that cap still includes figures and tables | Rejected without review when the call says so | Cut figures or text. Do not change margins |
| Class file or margins modified | Rejected without review when the call says so | Rebuild from a clean kit |
| Author name in the PDF, the metadata `Author` field, or the supplement | Desk reject | Strip it and re-export |
| Acknowledgements or an identifying grant number in the review copy | Desk reject | Move them to camera-ready |
| External link that adds results or a project page | Policy violation. Treat as a blocker | Delete it. Put the content in the PDF or the supplement |
| OpenReview abstract different from the PDF abstract | Reviewers bid on the wrong paper | Paste the PDF abstract into the form |
| Coauthor without a complete OpenReview profile, if the year requires one | The paper can be blocked at abstract registration | Check every author before that cutoff |
| A required form left empty | Incomplete submission | Fill it from logs or the official opt-out |

## Output

```text
[CVPR submission] ready / blocked
[Pages] <body count> of <cap> · references-only overflow: yes/no
[Style file] unmodified / patched
[Sweep] clean / <hits>
[OpenReview abstract matches PDF] yes/no
[Required form] not required / complete / missing
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- Abstract registration, paper deadline, and supplementary deadline.
- The page cap, and whether figures and tables count.
- Anonymity rules for links, arXiv, and self-citation.
- Required form fields, including any compute form.
- Whether submitting authors must enroll as reviewers.
- OpenReview profile requirements for every coauthor.
