---
name: aamas-author-response
description: Use when writing an AAMAS rebuttal, or reusing reviews for a resubmission or the AAAI fast track response. Orders concerns, answers with evidence and keeps anonymity. Does not invent results.
---

# AAMAS author response

## What the pages fix

The 2027 main-track rebuttal ran from 20 to 24 November 2026 and is over. Blue Sky papers that passed phase one have 4 to 7 January 2027. The pages read on 2026-12-07 do not state a length limit, whether new experiments are welcome, or whether the PDF may be revised during rebuttal; the Q&A says no submission file changes after the paper deadline. Read the instructions shown in OpenReview for the real box limits.

Reviewers have to acknowledge that they read the rebuttal and update their review, so a short, checkable response is likely to be read.

## Triage table

| Concern type | Response |
|---|---|
| Factual error about the paper | quote section and line, politely, once |
| Missing baseline you already ran | give the number and the setup |
| Missing baseline you have not run | say so, say what you expect and what would change your claim |
| Doubt about scope or relevance to agents | name the interaction result in two sentences |
| Assumption too strong | say where it is used and what survives without it |
| Presentation | accept, name the concrete edit |
| Request for a different paper | decline with a reason |

## Order by decision weight

Answer first whatever could move the paper between rejection, Findings and Proceedings: soundness, then whether the evidence supports the claim, then significance. Typos get one line at the end.

## Format that survives skimming

```text
Common points
C1 (R1, R3): partners unseen in training.
  Answer: Table 3 uses 5 held-out partners; we will say so in Sec. 5.1.
Reviewer 2
Q2.1: Why not compare with <method>?
  Answer: it assumes full observability, which our setting removes. With
  observability restored we obtain <value you actually measured>.
```

Never write a number you have not computed. If a run is still going when the window closes, say nothing about its result.

## Tone at the boundaries

- "The reviewer misunderstood" becomes "Section 4 did not make this clear enough".
- "Obviously" becomes the one-line argument.
- Do not name your institution, your earlier system or a public repository. Anonymity still holds.

## The AAAI fast track response

This is a different document: at most two pages explaining how the revision answers the AAAI reviews, with changes highlighted in the revised paper. Go reviewer by reviewer, quote the concern briefly, point to the page of the change. The materials are checked for accuracy against the AAAI submission, so include the review text exactly as exported, unedited.

## Output

```text
[Rebuttal] words or characters <n>/<form limit>
[Common points] <n>, [Per reviewer] <list>
[New evidence] <results actually obtained>
[Promises] <edits, each with section>
[Anonymity] clean yes / no
```

## Reverify each cycle

- Window dates and the limit shown on the review system.
