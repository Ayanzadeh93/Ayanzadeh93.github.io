---
name: eurosp-author-response
description: Use when drafting the EuroS&P rebuttal, 24 February to 1 March 2027: answering committee questions precisely, adding limited evidence and keeping anonymity. Does not invent results.
---

# EuroS&P author response

## The frame

The rebuttal is part of round two. Authors are invited to respond to questions from the committee, if there are any, and the response is used for the final decision. The window is 24 February to 1 March 2027, AoE, spanning a weekend. The pages read on 2026-12-07 give no length limit and no statement on new experiments; read the instructions that come with the reviews.

## Priority order

1. Questions the committee asked by name.
2. Factual errors that feed a negative verdict.
3. Doubts about soundness or safety.
4. Novelty challenges, with a precise delta.
5. Everything else, briefly or not at all.

## Answer template

```text
Q2 (asked by committee): Does the attack need a warm cache?
Answer: No. 
Evidence: Section 6.2 reports cold-start trials: <rate> over <n> runs.
Change: we will state this in the threat model table.
```

Lead with yes, no, or partly. Reviewers skim.

## Evidence during the window

If you ran something during December to February, report it as new, with setup and numbers, in one or two lines, and be ready for the committee to give it little weight if instructions forbid it. Never report a run that did not finish.

## Security-specific questions

| Challenge | Useful reply |
|---|---|
| "The vendor has patched this" | Versions affected, what the technique teaches beyond the instance |
| "Unrealistic attacker" | A deployment where the capability exists, or concede and narrow |
| "Ethics of scanning" | Rates, opt-out handling, approvals, complaints received |
| "Defence not tested adaptively" | The adaptive attempt you made, or say you have not |
| "Overlaps with recent work" | Dates, then technical difference |

## You cannot pull out

Withdrawal is closed once reviews have been sent. Use the response to correct, not to threaten to leave, and do not send the paper elsewhere before 18 March.

## Anonymity and channel

No names, no institution-hosted links, no contact with individual members. Process complaints go to the chairs, short and factual.

## Output

```text
[Rebuttal] due 1 March AoE, limit <from instructions>
[Questions] <n>, each answered yes/no/partly
[New runs] <list> labelled as new
[Promised edits] <list> that fit 13 pages
```

## Reverify each cycle

- Window, limits, rules on new results.
