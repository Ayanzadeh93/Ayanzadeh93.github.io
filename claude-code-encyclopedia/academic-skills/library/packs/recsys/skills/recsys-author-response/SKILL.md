---
name: recsys-author-response
description: Use when writing the RecSys rebuttal of 500 characters. Permits only factual errors and misconceptions, counts characters, and removes anything that would disqualify it. Does not plan revisions.
---

# RecSys author response

Use this in the rebuttal window (4 to 9 June in 2026). For tracks with no rebuttal, do nothing.

Call: https://recsys.acm.org/recsys26/call/

## The rule

A short anonymous rebuttal of 500 characters whose sole purpose is to indicate factual errors or misconceptions in the reviews. Revision suggestions, new material, or responses to the reviews disqualify it from the discussion. Further information comes with the reviews. Read it, as it wins over this page.

## Build

Each item: reviewer, what is wrong, where the paper shows it. Nothing else.

```text
R2: "random split" is incorrect; we use a global time split (Sec 4.1, l.412).
R2, R3: "baselines untuned" is incorrect; all methods had 100 trials (Sec 4.3, Tab 2).
R1: "MovieLens only" is incorrect; results on 3 datasets are in Tab 3.
```

The example is about 230 characters. Replace its facts with yours.

## Remove

| Phrase | Why |
|---|---|
| "We thank the reviewers" | 23 characters, no fact |
| "We will clarify" | Revision suggestion |
| "We ran" | New material |
| "We believe" | Response |
| "Due to space" | Explanation |
| "In our GitHub" | New material, identity |
| "The reviewer failed to" | Tone |

Quote the reviewer's wrong words, at most five of them, so that others find the place.

## Count

```bash
printf '%s' "$(cat rebuttal.txt)" | python3 -c 'import sys; t=sys.stdin.read(); print(len(t), "characters of 500,", len(t.encode()), "bytes")'
grep -nEi 'we will|we ran|new (result|experiment)|thank|believe|github|revis|camera' rebuttal.txt && echo "REMOVE" || echo "no disqualifying phrase found"
```

Spaces and line breaks count. Curly quotes and arrows may count as more than one if the form counts bytes, so type plain characters.

## Last check

Read every sentence and ask: is it about an error in a review? Could a chair, with only the PDF, verify it in ten seconds? If one sentence fails, cut it, since the penalty for one is the loss of all.

Have the sentence-level decision made by two authors. Submit a day early: the window is in AoE.

## Nothing eligible

Send nothing. Use the days to list what the next version needs.

## Output

```text
[RecSys rebuttal] send yes/no · characters <n> of 500
[Items] <reviewer: wrong words -> location>
[Each verifiable from PDF alone] yes
[Disqualifying phrases] none
[Second author agreed] yes
```

## Reverify each cycle

- Length and permitted content, with the instructions in the notification.
