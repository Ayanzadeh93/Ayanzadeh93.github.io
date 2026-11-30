---
name: acsac-writing-style
description: Use when writing ACSAC prose that shows usefulness, and when preparing the mandatory LLM Usage Statement and Ethical Considerations. Does not set the template.
---

# ACSAC writing style

Use this for the words.

Call: https://www.acsac.org/2026/submissions/papers/ · AI policy: https://www.acsac.org/2026/submissions/ai/

## Start where someone works

Open at a desk: an analyst with 400 alerts, a developer with a failing build, an administrator with a patch that breaks production. What they need to decide, what they have, what it costs to be wrong. Then why the present tools do not help, with a measurement. Your reader is a researcher who likes such desks.

Judged on: novelty, relevance to topics, technical correctness, quality of evaluation, clarity of presentation.

## Say what it takes to use

A paragraph that most papers lack and this audience looks for: prerequisites, hours to deploy, people needed, what breaks, how it is undone, what it costs per month. Put numbers.

## Claims

| Write | Not |
|---|---|
| "blocks 31 of 36 public exploits; the other five need X" | "blocks most attacks" |
| "adds 4 minutes to a 22-minute build" | "negligible overhead" |
| "7 false alarms per analyst per day at site A" | "low false positive rate" |
| "two administrators, half a day" | "easy to deploy" |
| "we reproduced 5 of 8 claims; two hold only on old kernels" | "results could not be confirmed" |

For R+R, be generous and exact: what you asked the authors, what they answered, what holds, what holds under conditions, and what you could not test. Never a tone of triumph.

## LLM Usage Statement

All use is disclosed, and undisclosed or irresponsible use is a ground for desk rejection. If language models were used, a separate, clearly marked section titled **LLM Usage Statement** stands at the end of the paper. It does not count toward the limit.

For editorial use the call prescribes the sentence:

> LLMs were used for editorial purposes in this manuscript, and all outputs were inspected by the authors to ensure accuracy and originality.

For use in the method: describe it explicitly in the paper, validate what it produced, discuss limits such as a closed model's effect on reproducibility, and address consent, ownership, bias, and footprint as the policy asks. Structure: where used, model and date, for what, how validated, limits.

If none was used, no statement is needed. If in doubt whether a tool counts, it does.

## Ethical Considerations

A section is required when the paper uses human subjects or sensitive data, or describes vulnerabilities: procedures to minimize harm, third parties, ethics review, disclosure done or planned.

## Output

```text
[ACSAC prose] <section>
[Desk] who, decision, cost of error
[Cost of use] prerequisites, hours, people, breakage, undo, money
[Claims] with counts <n of n>
[LLM statement] editorial sentence exact / method described / none used
[Ethics section] required <y/n>, disclosure <state>
[R+R tone] exact, authors contacted
```

## Reverify each cycle

- The prescribed sentence and when the statement is required.
