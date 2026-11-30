---
name: middleware-supplementary
description: Use when fitting a Middleware paper into 12 or 6 pages at 9 point. Counts appendices in and references, AI, and ethics sections out, and orders the parts. Does not write them.
---

# Middleware supplementary

Use this near the end.

Call: https://middleware-conf.github.io/2027/call-for-papers/

## Count

| Part | Counts |
|---|---|
| Text, figures, **appendices** | Yes: 12, or 6 for big ideas |
| References | No |
| Ethical Considerations | No |
| Generative AI Usage | No |

Order by the call: main content, bibliography, then the ethics section and the AI section after them. A technical appendix after the references still counts toward the 12. Type is 9 point in ACM `sigconf`.

The two free sections are for their purposes. An evaluation paragraph placed in "Ethical Considerations" will be noticed by the person reading for ethics.

## The page is dense at 9 point

Nine-point two-column pages hold a great deal, and reviewers tire. Use whitespace between arguments, figures at readable sizes, and short paragraphs. Filling every line because the limit allows it is not a virtue.

## Cut in this order

1. The history of distributed computing.
2. Architecture boxes named Manager, Controller, Agent, and Proxy, drawn twice.
3. API listings beyond the page-1 program and the calls discussed.
4. Implementation in terms of languages and libraries.
5. The third application, if it behaves as the second.
6. Sensitivity to parameters nobody tunes.
7. Related work listing features as check marks, where yours has all of them.

## Keep

Contract box. Cost when idle. Two below and two above. Breakage table. Baseline configuration. Lessons, for deployment papers. What is not promised.

## From 12 to 6

Not by compression. A big ideas paper argues for a direction: claim, why now, counterargument, first evidence, questions. If the 12-page paper has a strong evaluation, moving it to 6 pages loses the evidence that made it good, and revision is no longer possible.

## External material

Links to artifacts are encouraged and must be anonymized. No link to a preprint of the paper. Nothing needed for judgement outside the PDF.

## Output

```text
[Middleware space] type <x> · counted <n> of <12/6>, appendices inside
[Order] content, references, ethics <y/n>, AI <y/n>
[Type] sigconf 9 pt
[Cut] <items> · [Kept] contract, idle cost, 2+2, breakage, baselines
[Free sections] only their purpose
```

## Reverify each cycle

- The order and which parts are excluded, as the wording was new.
