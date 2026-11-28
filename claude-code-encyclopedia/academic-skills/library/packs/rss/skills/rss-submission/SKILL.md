---
name: rss-submission
description: Use when auditing an RSS PDF before upload. Checks an unmodified template, embedded fonts, no page numbers, and that a long paper is long for a reason. Does not invent a page cap.
---

# RSS submission

Run this on the built paper. Venue choice is `rss-topic-selection`.

Author page: https://roboticsconference.org/information/authorinfo

The standing page says: use the LaTeX or Word template and do not modify it. Do not add "Draft" or "To appear" marks. Do not include page numbers. Submit PDF only. Embed all fonts. Delays in the proceedings usually come from PDFs that do not embed fonts. Open the PDF and check the fonts before you upload.

RSS 2025, on that same page, had no page-length requirement. Papers are often about 8 pages. A 15-page paper is not an automatic reject, but the length has to be essential, and a verbose paper may be judged too long. Confirm the current year. Do not invent an 8-page cap, and do not treat "no cap" as a reason to repeat yourself.

No submission deadline is stored here. Open the current RSS site before you upload.

## Mechanical sweep

```bash
pdffonts paper.pdf | awk 'NR>2 && $0 !~ /yes/ { print }'
pdfinfo paper.pdf | grep -E '^Pages:|^Title:|^Author:' || true
pdftotext -q -f 1 -l 1 paper.pdf - | grep -nEi 'draft|to appear' || true
```

`pdffonts` lines that are not embedded are a blocker. A page number in the PDF is a blocker. `pdfinfo` Author is a blocker only if this year's review is anonymous. Check that on the live page before you treat a name as a leak.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Template margins, fonts, or spacing changed | The author page says this can delay publication | Rebuild from the unmodified template |
| "Draft" or "To appear" on a page | Forbidden by the author page | Remove the marks |
| Page numbers present | Forbidden by the author page | Turn them off and re-export |
| Fonts not embedded | Proceedings delay | Re-export with fonts embedded |
| An 8-page cap copied from IROS | You cut a paper the venue did not ask you to cut | Confirm the live rule. The standing RSS page has no cap |
| A 15-page paper that repeats one method | Reviewers may treat it as too long | Cut the repetition. Keep the length only where the idea needs it |
| Names left in during an anonymous year | Identity leak | Strip them |

## Output

```text
[RSS submission] ready / blocked
[Template] unmodified / patched
[Fonts embedded] yes/no
[Page numbers] absent / present
[Pages] <count> · cap stored: none, confirm the year
[Anonymity] not required / clean / hits
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- The deadline and timezone.
- Whether the no-page-cap sentence is still on the author page.
- The review mode.
- Demo-track file rules, if this is a demo.
- https://roboticsconference.org/information/authorinfo
