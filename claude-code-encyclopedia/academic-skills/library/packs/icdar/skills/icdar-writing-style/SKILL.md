---
name: icdar-writing-style
description: Use when writing an ICDAR paper in LNCS single column: using 17 pages well, showing document images, naming scripts and collections, stating claims precisely. Does not count pages.
---

# ICDAR writing style

## Seventeen single column pages

LNCS pages are small and the references are inside the count, so the room is similar to a ten page two-column paper, not a journal article. A plan that works, as advice:

| Part | Pages |
|---|---|
| Abstract and introduction | 2 |
| Related work | 2 |
| Method | 4 |
| Data and protocol | 2 |
| Results, ablation, error analysis | 4 |
| Conclusion | 0.5 |
| References | 2.5 |

## Show the page

Document research is visual, and a reader wants to see the material in the first two pages. Open with a crop that makes the difficulty obvious: bleed-through under a ledger entry, a table without ruling lines, a stamp over a date. Mark the region, give the transcription or the expected structure, and show what a current system outputs.

## Figure legibility in LNCS

- Crop; never shrink a whole page to a thumbnail with unreadable text.
- Use vector overlays for boxes and polygons, with line styles that survive greyscale.
- For right to left or complex scripts, check that the PDF shows shaping and direction correctly, since LaTeX setups often break it silently. Rendering the example as an image can be safer than typesetting it.
- State the source collection under each sample and confirm you may reproduce it.

## Name things precisely

| Loose | Precise |
|---|---|
| OCR accuracy of 95% | Character error rate 5.0% after the stated normalisation |
| Handwritten documents | Eighteenth century parish registers in one hand (illustration) |
| Layout analysis | Detection of text regions, or logical labelling, say which |
| Unseen data | Pages from writers, books or templates absent from training |
| Zero-shot | No fine-tuning and no examples in the prompt |

## Contribution list

Three items at most, each testable and tied to a section: a representation, a training or decoding method, a resource, or a finding. "Extensive experiments" is not a contribution.

## Error analysis as prose

Give categories with counts and one picture each. "Of 200 sampled errors (invented figure), 90 are merged adjacent columns" tells a reader where the next paper should start.

## Third person for yourself

Cite your own earlier work as "Author et al. showed", never "in our earlier system". Dataset names that only your lab uses identify you as surely as a name; describe them neutrally.

## Tables

Report one split per table block, mark which numbers you reproduced and which you copied, and bold nothing that was obtained under a different protocol.

## Output

```text
[Opening image] <what it shows>
[Contributions] <n, each with section>
[Vague terms] <replace with>
[Scripts rendering] checked yes/no
```

## Reverify each cycle

- Format named in the call, anonymity wording.
