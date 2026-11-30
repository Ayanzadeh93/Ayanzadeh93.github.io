---
name: uai-review-process
description: Use when UAI reviews are released on OpenReview. Reads them by correctness, claims, and assumptions, and plans a ten-day discussion. Does not write posts.
---

# UAI review process

Use this on release day (23 April in 2026). Reviews, discussion, and decision all happen on OpenReview, visible to the assigned committee only. After decisions accepted papers, and rejected ones that opt in, become public with reviews and responses. What you write in April will be read for years.

Instructions: https://www.auai.org/uai2026/submission_instructions

## Triage

| Kind | Sign | First step |
|---|---|---|
| **Correctness** | "Step (14) is not justified" | Stop everything. Check today, by two people |
| Assumption | "A3 is strong" | Example where it holds, dial experiment |
| Claim and evidence | "C3 not supported" | Support or shrink |
| Novelty | "Known since X (1987)" | Read X tonight |
| Significance | "When would one use it?" | The decision from the third question |
| Experiments | "More baselines" | Which, and would it change a claim? |
| Clarity | "I could not follow Sec. 4" | Rewrite the paragraph and post it |
| Misreading | Wrong symbol, wrong theorem | One line with place |

Correctness first, always. If there is an error: find how far it reaches with the proof ledger, try a repair for two days, and post honestly in either case. A repaired proof in the discussion has saved many papers. A defended wrong one has sunk their authors' next ones.

## The people

Area chairs encourage reviewers to acknowledge responses. Reviewers, authors, and chairs discuss. A silent reviewer is normal. After three days a short polite note to the area chair is fine: "R2 has not yet had a chance to see our reply on T2."

## Ten days

Days 1 and 2: read, triage, divide. Days 2 to 5: post answers as they are ready, correctness first. Days 3 to 8: experiments and second replies. Day 9: summary to the area chair. Day 10: nothing new.

## Reading scores

Change of score after discussion is usual for papers with clear answers. Watch for the reviewer whose only concern you answered.

## Decisions

June. Accepted papers are posters with spotlights, some with longer presentations. Rejected ones stay private unless you opt in. Opting in gives a public record that the next venue's reviewers might see: think about it.

## Output

```text
[UAI reviews] correctness <n>, assumption <n>, claim <n>, novelty <n>, significance <n>, misreading <n>
[Correctness status] <statement>: checked by two / repaired / broken, reaches <x>
[Plan] day 2 <x>, day 5 <x>, day 9 summary
[Silent reviewers] note to AC on <date>
[Opt in if rejected] yes/no, agreed by all
```

## Reverify each cycle

- Discussion dates and what becomes public.
