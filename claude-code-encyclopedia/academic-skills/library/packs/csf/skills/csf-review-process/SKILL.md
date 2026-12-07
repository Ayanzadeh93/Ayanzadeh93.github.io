---
name: csf-review-process
description: Use when anticipating or interpreting CSF reviews, the accept, major revision and reject outcomes, shepherding and the AI rules binding reviewers. Does not predict acceptance.
---

# CSF review process

## The shape of it

Reviewing is double-blind, in three cycles. Outcomes are accept, reject or major revision, and some accepted papers are shepherded for minor changes. The pages read on 2026-12-07 do not state a rebuttal phase, a number of reviewers or a score scale.

## Reviewers and AI

CSF follows the ERC position, resting on confidentiality and not delegating the judgment: reviewers may not paste any part of a submission into a cloud AI tool, may not use any AI system, local ones included, to summarise a paper instead of reading it or to assess its merits, and may use AI to polish their language or search for background.

Policy: https://csf2027.ieee-security.org/aiforreviewers.html

If you serve as a reserve reviewer, these bind you too.

## If identity slips

The FAQ says an author is not penalised when a reviewer discovers identity through a subtle clue or oversight, and that posting your paper or giving talks is fine, while deliberately telling PC members, for example by e-mail or a major mailing list announcement, is not.

## Read a draft as this committee would

| Lens | Question it asks |
|---|---|
| Definition critic | Does the definition accept an obviously insecure system? |
| Proof checker | Where is compositionality or induction quietly assumed? |
| Practitioner | Who could meet the assumptions? |
| Historian | Was this done in the 1990s under another name? |
| Ethicist | Who could be harmed, and was that handled? |

## Reasons a paper falls, as I see them

- Foundations thin: desk risk.
- Definition motivated only by what the technique can prove.
- Theorem true but weak: bounded sessions or no declassification, unstated until page 9.
- Case study that does not use the new idea.
- Body unreadable without the appendix.
- Ethics silent about a live-system experiment.

## Decoding the decision

| Outcome | First move |
|---|---|
| Accept with shepherd | Send the shepherd a change plan within days |
| Major revision | Extract numbered requirements; confirm which cycle you target |
| Reject | Separate fixable evidence gaps from scope verdicts |

A scope verdict, "not foundational", is rarely cured by more experiments. It is cured by a definition and a theorem, or by another venue.

## Output

```text
[Outcome] <x> on <date>
[Requirements] numbered list
[Lens that bites hardest] <x>
[Next cycle] <date> or <other venue>
```

## Reverify each cycle

- Decision categories and reviewer policy.
