---
name: fast-author-response
description: Use when writing the FAST response of at most 1000 words, enforced as a hard limit. Allows corrections, answers, clarifications, and requested data. Does not add unrequested work.
---

# FAST author response

Use this in the response period (three days in FAST '27: 18 to 20 May and 17 to 19 November 2026). Early rejected papers get none.

Call: https://www.usenix.org/conference/fast27/call-for-papers

## Limits

Optional. At most 1000 words, with a hard limit: exceeding it impacts the paper negatively. Content: correct factual errors, address reviewers' questions, clarify the ideas. New experiments and data may appear **in response to a reviewer's request**. Not otherwise.

## Shape

A thousand words is long, and reviewers read forty of these. Spend about 600.

```text
COMMON: device state (A, C, D)
All results in Sections 5.2 to 5.5 are at steady state: the whole device was written
twice and throughput is flat for 30 min before measurement (p.8, left). We will say so
in each caption. D asked for a second SSD: we ran Fig. 7 on a drive from another maker.
Our gain is 1.6x there (2.1x in the paper). We will report both and use 1.6x in the
abstract.

B, crash after rename
The directory block is journaled before the data pointer (Sec. 4.3, step 4). A crash
between steps 4 and 5 leaves the old file. The harness explored 41,000 states of this
sequence with no violation. It does not cover device reordering across FUA, which we
will state as a limit.
```

Replace facts by yours. Properties to copy: the answer is in the first line, with its place. New data say who asked. The consequence for a claim is stated, even if it shrinks. The limit of the checker is volunteered.

## Order

1. Points that several reviewers share and that decide.
2. Correctness.
3. The closest comparison.
4. Specific questions, by reviewer.
5. One line for everything else.

## Runs within three days

Only from a saved state. A benchmark on a freshly formatted file system because the aged one is gone does more harm than silence. State the run's conditions in ten words. If the result is worse than hoped, report it.

## Not allowed, not wise

- Unrequested experiments, however good.
- A new design.
- Identity: names, links, "our production".  In deployed papers the company may be named as in the paper.
- Argument about scores.
- "We will add" without a person and a date, since a shepherd will hold you to it.

## Count

```bash
wc -w response.txt     # 1000 is the wall; aim for 600
grep -nEi 'we will' response.txt | wc -l    # promises: each needs an owner
grep -nEi 'reviewer (fails|misses|should)|obvious|clearly' response.txt
```

HotCRP may count words differently from `wc`. Paste it early and look at the counter.

## Output

```text
[FAST response] words <n of 1000>, counter checked
[Deciding points] <point -> place / data, who asked>
[New data] run on state <id>, conditions stated
[Claims reduced] <old -> new>
[Promises] <n>, owners <names>
[Anonymous] yes · submitted <time>
```

## Reverify each cycle

- Length, window, and what may be included.
