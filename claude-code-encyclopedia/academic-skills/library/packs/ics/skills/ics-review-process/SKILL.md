---
name: ics-review-process
description: Use when ICS reviews open before the 3-day rebuttal. Triages by bound, data at hand, and time to measure. Does not write the reply.
---

# ICS review process

Use this in the first two hours.

Call: https://dipsa-qub.github.io/ICS2026-webpage/call-for/call-for-papers.html

## What happens

Double-blind review by the committee and an external one. A rebuttal phase, then discussion that takes your response into account, then decision. Criteria: novelty, technical soundness, potential impact on the field. In 2026 rebuttals lasted from the first to the last of three days, two weeks before the decision in both cycles.

Only the program co-chairs may be contacted, about anything.

## Triage sheet

Three numbers per comment: effect on the outcome (0 to 3), certainty of your answer (0 to 3), hours needed.

| Comment | Effect | Certainty | Hours | Do |
|---|---|---|---|---|
| Baseline flags wrong | 3 | 3, flags recorded | 0 | First |
| Is it bandwidth or latency? | 3 | 2, counters exist | 2 | Query |
| Vendor library newer version | 2 | 1 | 8 | Run tonight |
| Only two machines | 2 | 0 | 100 | Concede |
| Missing paper Z | 1 | 3 | 1 | One line |
| Novelty against W | 3 | 2 | 1 | Mechanism sentence |
| Typos | 0 | 3 | 0 | Skip |

Multiply effect by certainty, divide by hours plus one. Work from the top.

## Reading between lines

- *"The speedup is surprising."* They do not believe it. Show the model and a counter.
- *"Limited to kernels."* They want the application share.
- *"Engineering."* Mechanism not seen. Give the transferable rule.
- *"Incremental over W."* Same first three cells in the table. Say the difference.
- *"Evaluation on old hardware."* Will the conclusion survive? Answer with the model on the new one, labelled as a prediction.
- *"Simulator results."* Validation.

Disagreement between two reviewers about a fact is worth more than agreement on an opinion: resolve it with a page and line.

## If the paper is weak in all reviews

Use the window to understand. Ask nothing of the committee. Collect what a revision needs. ICS's other cycle is closed to this paper.

## Output

```text
[ICS triage] comments <n>, worked in order <list>
[Believed?] surprising numbers <list> -> model, counter
[Runs tonight] <name, hours, machine free: yes/no>
[Concede] <list>
[Factual conflict between reviewers] <fact -> page, line>
[Contacts] co-chairs only
```

## Reverify each cycle

- Rebuttal window and whether author responses are seen by all reviewers.
