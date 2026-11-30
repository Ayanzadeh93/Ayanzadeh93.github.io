---
name: acsac-supplementary
description: Use when fitting an ACSAC paper into 11 pages with 5 for references and appendices and 16 in total, plus the uncounted LLM statement. Does not write content.
---

# ACSAC supplementary

Use this at layout time.

Call: https://www.acsac.org/2026/submissions/papers/

## Limits (2026)

| Part | Limit |
|---|---|
| Body, double-column | 11 |
| Well-marked references and appendices | 5 |
| The full PDF | 16 |
| LLM Usage Statement | Does not count |

The committee need not read appendices. Limits are strictly enforced. Modifying margins, line spacing, or font size is not allowed. US letter, not A4. `\documentclass[conference,compsoc]{IEEEtran}`, IEEEtran 1.8b.

References share the five with appendices. Sixty references take about one and a half pages. Three and a half remain.

The statement at the end is uncounted, but a 17-page file may trip an automatic check. Keep it on page 16 if you can, or ask.

## Put in the body

The desk, the threat, the mechanism, realistic evidence, false alarms, what broke, the built-in alternative, cost of use, limits, ethics if required.

## Put in the appendix

Full lists of affected versions. Queries, rules, prompts. Interview guide and codebook. Extra corpora with the same conclusion. Proofs. For R+R: the deviation log and per-claim details.

Each with a sentence in the body that says the result.

## Trim

1. Background that an ACSAC reviewer teaches.
2. A system overview drawn twice.
3. Screenshots of dashboards.
4. Three threat variants, when two fall to the same defence.
5. A discussion section that apologizes.
6. Related work as prose that the table already says.

Keep the paragraph on cost of use even when a figure has to go. It is the paragraph this venue is for.

## Not too short

The chairs may desk-reject submissions with too little content. A seven-page paper needs to feel complete: if there is room, add the realistic experiment, rather than pages of setup.

## Output

```text
[ACSAC space] body <n> of 11 · refs + appendix <n> of 5 · total <n> of 16
[LLM statement] at the end, page <n>
[Template] IEEEtran conference compsoc, letter, unmodified
[Body holds] cost of use, false alarms, broke, alternative: yes
[Appendix] each item with its result in the body
```

## Reverify each cycle

- 11 + 5 = 16, and what is excluded.
