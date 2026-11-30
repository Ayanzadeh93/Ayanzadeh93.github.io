---
name: sigcse-supplementary
description: Use when fitting a SIGCSE paper into six pages with author blocks, acknowledgement space, and a seventh page only for references. Decides where materials go. Does not shorten prose by itself.
---

# SIGCSE supplementary

Use this when the draft has seven and a half pages.

Call: https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1

## What the six pages contain

Title, author information, abstract, main text, tables and illustrations, acknowledgements, and supplemental material. Page 7, if there is one, has **only** references. No appendix on it. The ACM templates show an appendix after the references: do not use it.

| Reserved space | How much |
|---|---|
| Author blocks | Four lines each, three blocks per row, one block **per author** even at the same institution |
| Abstract | Up to 250 words |
| CCS concepts, keywords | Yes |
| ACM reference format, copyright block | Placeholders |
| Acknowledgements | Blank space for the true text, inside six pages |

With seven authors, three rows of blocks take a good part of the first column height. Build the page with placeholders on the first day, as otherwise the paper is too long on the last. Space for authors may not be left on page 6. The chairs say it may lead to desk rejection because they cannot verify the limit.

## Where the rest goes

There is no supplementary file in the instructions. Instruments, assignments, and codebooks go to an archive that can be cited. During review any link has to be anonymous. The paper must stand without it, as reviewers judge six pages.

If the instrument **is** the contribution, it must be in the paper: a table of items in two columns takes a third of a page.

## Cutting order

1. The history of computing education in the introduction.
2. The definition of terms that each attendee knows.
3. Demographic table columns not used in any analysis.
4. Figures that show three bars: write the numbers.
5. Survey items with the same answer: one sentence.
6. Second and third quote for the same theme.
7. Future work beyond two sentences.
8. Screenshots of a login page.

## Keep

Context of the course. Response rates. Flow of participants. Limitations. ERT: costs and what failed. PCI: the strongest objection. CER: methods with enough detail to repeat.

## References

One page at most. If they need more, they start on page 6. Keep DOIs. Cut string citations to the two that matter, because each one is checked for support of its claim.

## Typography

"You must NOT alter any of the templates", including font size and margins. US letter. `sigconf`. No `\vspace{-`, no smaller captions. Papers that break limits or format are desk rejected without review.

## Output

```text
[SIGCSE pages] body <n>/6 with author blocks <n authors, rows> and acknowledgement space <lines>
[Page 7] only references / none
[Appendix] none anywhere
[Archive] instruments, assignments, codebook: anonymous link <x>
[Cut] <items> · [Kept] context, rates, flow, limits, <track items>
[Template] unaltered, US letter
```

## Reverify each cycle

- Page counts, poster counts, and template instructions.
