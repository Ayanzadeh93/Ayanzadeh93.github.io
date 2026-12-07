---
name: icpc-review-process
description: Use when simulating or interpreting ICPC peer review, criteria by track, reviewer counts and desk rejection risks, before or after reviews arrive. Does not guess scores or acceptance odds.
---

# ICPC review process

## What the pages state

| Track | Reviewers | Anonymity | Judged on |
|---|---|---|---|
| Research | at least three PC members | double-anonymous; reviewers may not sign | soundness, significance, novelty, verifiability, presentation |
| ERA | at least three | double-anonymous | novelty, significance, soundness, presentation, preliminary evaluation, encouraged sharing |
| RENE | at least three | authors named, reviewers anonymous | depth of study, clarity, conclusions, actionable insight, artifacts, rigor |
| Tool | three | not double-anonymous | relevance, quality, maturity, adoption and impact |
| Journal First | track committee | not stated | scope and eligibility only; no reviews returned |

The research track lists review process co-chairs on its page. The pages read on 2026-12-07 give no score scale, discussion procedure, acceptance rate or revision round.

## Mock review

Ask three readers to each take a role and write one paragraph per criterion.

- **The experimentalist** hunts confounds: order, size, familiarity, ceiling effects, tests chosen after seeing data.
- **The tool builder** asks whether the support would work on a real repository, what it costs to set up, what the baseline tool already does.
- **The theorist** asks which account of comprehension predicts the result and what the paper changes about it.

## Common weak points, from my reading of the field

| Symptom | Reviewer thought | Fix before submitting |
|---|---|---|
| Only automatic text metrics for summaries | Nobody understood anything | Human or task based check |
| 12 students, many tests | Noise | Fewer questions, honest framing, or ERA |
| Snippets of five lines | Does not generalize | Longer real methods, or narrow the claim |
| Model compared on public code | Memorized | Fresh or private code |
| No data and no reason | Cannot verify | Write the data statement |
| Related work stops at 2022 or starts there | Missing context | Cover both |

## The RENE bar

The RENE page is direct about null results: one that comes from misplaced expectations or too little power is not a good submission. A negative result paper therefore needs a power or sensitivity argument that the study could have seen the effect. Show the interval and which effect sizes it rules out.

## Conduct

Do not approach committee members. Concerns about process go to the program chairs. Withdrawal is possible through the system until the final decision, and moving the paper elsewhere without withdrawing first breaks the concurrent submission policy.

## Output

```text
[Mock verdict] per criterion: strong / adequate / weak, with one reason
[Top three risks] <risk -> change>
[Desk reject exposure] <items or none>
```

## Reverify each cycle

- Criteria per track, reviewer count, and any announced response or revision phase.
