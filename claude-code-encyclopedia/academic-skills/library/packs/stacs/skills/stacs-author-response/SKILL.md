---
name: stacs-author-response
description: Use when writing a STACS rebuttal in EasyChair after receiving reviews: triage, correcting misreadings, handling a claimed proof gap and staying anonymous. Gives a structure and examples. Does not invent results.
---

# STACS author response

## The window

For 2027 the rebuttal ran from 30 November to 3 December 2026, AoE. Authors receive the reviews and have a few days. The rebuttals become part of the PC discussion but receive no specific responses. The pages read state no length limit; EasyChair may show one in the form, so look there first.

Sources: https://events.gwdg.de/event/1460/overview · https://events.gwdg.de/event/1460/page/476-submissions

Since the 2027 window has closed, use this for a later edition after checking its dates.

## First day

1. Read all reviews once without replying.
2. List every factual claim a reviewer made about your paper.
3. Mark each true, false or unclear.
4. Assign proof questions to whoever wrote the proof.

## Order of the reply

1. The most dangerous point first, usually correctness or novelty.
2. Direct answers to direct questions, numbered by reviewer.
3. Brief acknowledgement of presentation fixes in one block.

No opening thanks paragraph is needed beyond a line.

## Handling a claimed gap

| Situation | What to write |
|---|---|
| Reviewer misread | Point to the exact line, restate the step in two sentences, offer a clearer wording |
| Step omitted but true | Give the missing argument in full if short |
| Real error, local fix | Admit it, give the fix, say which statements change and which do not |
| Real error, no fix | Say so. Withdrawing or narrowing keeps your reputation |

Invented example:

> **R2, Lemma 5.** The reviewer asks why the union bound covers adaptively chosen sets. The sets are fixed before the sample is drawn: they depend only on the input graph (Definition 3). We will say this in the lemma.

Another:

> **R1, comparison with the 2021 dynamic-programming method.** That method gives n^O(k). Our bound is 2^O(k) n^2. The difference is Lemma 4, which replaces the guess of all k positions by a representative family of size depending only on k.

## What not to do

- Do not add new theorems. The committee reviewed the submitted file.
- Do not argue about scores or tone.
- Do not reveal identity: no "as we showed in our follow-up", no links to your pages. External sub-reviewers may see the rebuttal content through discussion, and the call asks for anonymity.
- Do not promise a rewrite that cannot fit in 15 pages.

## Output

```text
[Rebuttal] deadline <date AoE>, limit <as shown in EasyChair>
[Point 1] <reviewer, issue, answer, evidence line>
[Errors admitted] <list or none>
[Camera-ready promises] <list, page cost>
```

## Reverify each cycle

- Window dates, any character limit in the form.
