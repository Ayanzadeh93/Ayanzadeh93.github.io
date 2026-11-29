---
name: vis-submission
description: Use when auditing an IEEE VIS 2026 full paper before upload. Checks the 9-plus-2 page split, the current VGTC template, blind mode, and the stated desk-reject reasons. Does not write the paper.
---

# IEEE VIS submission

Run this on the built full paper. Venue choice is `vis-topic-selection`. Studies with people also need `skills/shared/study-ethics/`.

Guidelines: https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines
Template: https://tc.computer.org/vgtc/publications/journal

VIS 2026 snapshot: papers are strictly limited to up to 9 pages of content plus up to 2 pages of further material. Those final two pages include references, links to supplemental material, figure credits, and acknowledgements. The template changed in 2024 and the guidelines say it continues to evolve. Download the current VGTC journal template. Do not use a CVPR, CHI, or pre-2024 VIS file.

Both double-blind and single-blind submissions are allowed. Double-blind is recommended. The PDF, the supplement, and the form must use the same mode.

The guidelines say some papers may be desk-rejected before review if they are clearly out of scope, written so poorly that a reader cannot follow them, formatted wrong, obviously below the venue, or otherwise not appropriate. Formatting is not a camera-ready problem. It is a submission problem.

## Mechanical sweep

```bash
pdfinfo paper.pdf | grep -E '^Pages:|^Author:' || true
pdftotext -q paper.pdf - | awk 'END { print NR " text-lines" }'
pdftotext -q paper.pdf - | grep -nEi \
  'github\.com|our (previous|prior) (paper|system)|acknowledg' \
  || true
```

Count pages in a viewer. Under the 2026 rule, pages 1–9 are content and pages 10–11 may hold only references, supplemental links, figure credits, and acknowledgements. A twelfth page is over the cap. `Author` metadata is a problem in double-blind review. An acknowledgement hit is a problem in double-blind review even though the guidelines place that section in the last two pages. Identifying thanks wait until camera-ready.

## Desk-reject table

| Finding | Result | Fix |
|---|---|---|
| More than 9 content pages, or more than 2 pages after them | Over the 2026 strict limit | Cut. Do not shrink the template |
| Content hiding in the last two pages | Those pages are not for new results | Move it into the 9 or delete it |
| Old or non-VGTC template | Formatting desk reject | Rebuild from the current kit |
| Double-blind PDF with names, a lab URL, or identifying acknowledgements | Anonymity failure | Strip them. Check metadata |
| Single-blind form and a double-blind PDF, or the reverse | The submission is inconsistent | Pick one mode |
| No encoding and no task | Out of scope | This is not a full VIS paper |
| Prose that hides the claim | The guidelines name poor communication as a desk-reject reason | Rewrite the first page. Use `vis-writing-style` |

## Output

```text
[VIS submission] ready / blocked
[Content pages] <count> of 9
[Trailing pages] <count> of 2
[Template] current VGTC / wrong
[Blind mode] double / single / mixed
[Sweep] clean / hits
[Study ethics] not a human study / complete / missing
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- The 9+2 split.
- The template revision date.
- Whether both blind modes are still allowed.
- The full-paper deadline and timezone.
- Desk-reject reasons on the live page.
- https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines
