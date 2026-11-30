---
name: pets-author-response
description: Use when writing PoPETs rebuttals of 250 words for each review, summaries of changes, and notes to the revision editor. Corrects, answers, concedes. Does not promise new studies.
---

# PETS author response

Use this in the rebuttal week (12 to 18 January or 10 to 16 April 2027) and during revision.

Call: https://petsymposium.org/cfp27.php · Authors: https://petsymposium.org/authors-2027.php

## 250 words, each

You submit a separate answer to each review, of up to 250 words. Consequences:

- Each has to stand alone. Do not write "see answer to B".
- Shared concerns are answered in each, with the same numbers, in the words of that reviewer.
- Four reviews are a thousand words, but nobody except the meta-reviewer reads all.
- Late reviews give you an additional chance to answer. Keep someone available.

## What to spend them on

A revise decision needs a list which editors believe in. Your aim is to let the reviewer write that list. State for each serious concern: agree or not, why, and **what change would settle it**.

| Sentence | Use |
|---|---|
| "The observer also sees timing; Sec. 5.2 bounds it at 0.3 bit." | Fact |
| "You are right that ε covers one week. Over a year it is 4.1; Table 3 can show both." | Concession with the change |
| "We do not claim protection against a colluding provider (Table 1, row 2)." | Scope |
| "Interviews are with 14 people from two organizations; we will not say 'journalists'." | Claim reduced |
| "We are running a larger study." | Promise. Leave out |
| "The reviewer misunderstands." | Leave out |

Order: correctness, claim, missing evidence, rest. One line per point. Numbers from the paper or derived from it.

Example of the shape, with invented content:

```text
(1) Adaptive attack. Agreed: Sec. 6.1 trains the attacker on undefended traces. With the
defence known, its precision at base rate 1e-3 is in App. C (0.11, against 0.64
undefended). A revision could move this to Fig. 5 and use it in the abstract.
(2) Relevance. The prototype runs inside the client described on page 1; cost per message
there is Table 4, not the microbenchmark of Table 2.
(3) Consent of relay operators: they were asked and 3 of 19 declined (Ethics, par. 2).
```

```bash
for f in rebuttal_*.txt; do test -s "$f" || { echo "STOP: no rebuttal_<review>.txt files"; exit 1; }
w=$(wc -w < "$f" | tr -d ' '); echo "$f $w words"; [ "$w" -gt 250 ] && echo "OVER 250: $f"
grep -nEi 'reviewer (a|b|c|d)\b|see (our )?answer|our (previous|earlier)|github\.com|we (will|plan to) (run|conduct|perform)' "$f"; done
```

## Summary of changes

Required for revisions and PoPETs resubmissions. PDF. Main changes in two paragraphs. Point by point on the meta-review: concern, what was done, section. Other points. Disagreements with reasons. Other changes, no typos. A diff helps if edits are not everywhere. Reviewers read it before the paper, therefore it deserves as much care. Anonymous.

## To the revision editor

Short mail with each draft: which criteria are complete, which partial, what you ask. Never send a surprise. If a result goes against you, report it with the reduced claim.

## Output

```text
[PETS response] reviews <n>, words <n, n, n, n> of 250 each
[Per concern] agree / disagree / scope, change that settles it
[Promises of new studies] none
[Standing alone] checked by <who>
[Summary of changes] criteria <n of n>, disagreements <n>
[Editor] draft <n> sent <date>, partial items <list>
```

## Reverify each cycle

- Word limit and rebuttal dates.
