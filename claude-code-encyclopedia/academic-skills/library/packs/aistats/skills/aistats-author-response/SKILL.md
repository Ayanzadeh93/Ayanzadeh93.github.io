---
name: aistats-author-response
description: Use when drafting an AISTATS rebuttal: 5,000 characters per review, 2,500 for the preliminary meta-review, replies to the AI review, no links. Does not fabricate analyses.
---

# AISTATS author response

## The 2027 limits

The window ran from 16 November to 24 November 2026 for writing, with discussion until 3 December. Both are closed. Keep these rules as a template and check the next year's page.

- One response per review, at most 5,000 characters.
- One extra answer to the preliminary meta-review, 2,500 characters.
- External links, including to figures, are not allowed.
- The AI review can be answered like any review; the AI does not answer back.
- Everything goes through OpenReview, not email.

The chairs describe the rebuttal as clarification, not a rewrite, and say a short correction of a misunderstanding often does more than a long reply.

## Start from the meta-review

It tells you which concerns decide the outcome. Draft the 2,500-character answer first as a map: each listed concern, one line of resolution, and which review response holds the detail.

```text
To AC.
(1) Coverage claim under dependence: restricted to i.i.d.; we will state this
    in the abstract and Thm 2. Details: R2-Q1.
(2) Missing classical baseline: added comparison below in R1-Q2.
(3) Proof of Lemma 4: the step is a union over the cover; full line in R3-Q1.
```

The content above is invented to show the shape.

## Handling mathematical objections

| Objection | Reply |
|---|---|
| "Lemma is false" with a counterexample | check it; if right, give the corrected statement and what still follows |
| "Step unjustified" | write the missing line in plain-text math |
| "Assumption unrealistic" | name settings satisfying it, and the behaviour observed without it |
| "Rate not optimal" | cite the lower bound if one exists; otherwise say it is open |

Admitting a fixable error early is usually stronger than arguing around it.

## Replying to the AI review

Treat its important-errors section seriously, because reviewers are asked to verify it and will see your reply. If it is wrong, show why in two lines. If it found a real typo in a bound, thank it by fixing it. There is a feedback button visible only to programme chairs for comments on the tool itself.

## Characters, not words

```bash
for f in resp_R*.txt; do n=$(wc -m < "$f"); echo "$f $n/5000"; done
echo "AC $(wc -m < resp_pmr.txt)/2500"
```

OpenReview may count line breaks and math markup differently, so leave a margin.

## The late checklist

If the paper lacked the reproducibility checklist, this window was one of the two places to supply it, as text in an official comment.

## Withdrawal

The rebuttal page encourages withdrawing if you do not believe the paper will make it.

## Output

```text
[Responses] R1 <chars>, R2 <chars>, R3 <chars>, AC <chars>
[Listed concerns answered] <n/n>
[Errors conceded] <list with fix>
[Links] none
```

## Reverify each cycle

- Character limits, link rule and window.
