---
name: interspeech-author-response
description: Use when drafting an Interspeech rebuttal during 13 to 20 April 2027: triage concerns, answer with evidence, stay anonymous, avoid promises the camera-ready cannot hold. Does not submit it.
---

# Interspeech author response

## The window

Rebuttals run 13 to 20 April 2027. The pages read on 2026-12-07 do not state a character limit, whether new experiments are allowed, or who sees the text. Read the instructions in CMT on the first morning and shape the draft to them. Until then, prepare a draft of a few hundred words that can be cut.

## Triage

| Concern type | Action |
|---|---|
| Factual misreading | Correct it, point to section and table |
| Missing comparison you already have | Give the number and conditions |
| Missing comparison you lack | Say what can be added honestly, or state the limit |
| Disagreement on significance | One concrete use or finding, not adjectives |
| Reviewer is right | Concede in a sentence and narrow the claim |

Answer first whatever would move a borderline score: usually correctness and fairness of comparison, rarely wording.

## Constraints from the other rules

- The author list is frozen, and nothing in a rebuttal changes that.
- Anonymity still applies. No links to your lab page, no "our released toolkit".
- A rebuttal promise must fit the same page limit at camera-ready, 9 June, one week after notification. Do not promise a new experiment that needs three weeks.

## Pattern

```text
We thank the reviewers. The main concern (R1, R3) is the comparison's fairness.
- Same data? Yes: both systems use the splits of Sec. 3 and one scoring script.
- R2: "no significance test". Speaker bootstrap on Table 2 gives a WER difference
  of 0.9 points, 95% interval 0.4 to 1.4 (illustration). We will add it.
- R3: unseen language. We did not test this; we will say so in the conclusion.
```

## Tone

Reviewers are colleagues who volunteered, one of them perhaps because their own paper required it. Quote their point briefly, answer it, move on. No complaints about expertise.

## If new numbers are allowed

Run only what answers a stated concern, with the same protocol. Report it even when it is unflattering. A number produced under rushed, different conditions does more harm than "we have not run this".

## Weak and strong replies

| Weak | Strong |
|---|---|
| The reviewer misunderstood our method | Sec. 2.2 may be unclear: the adapter sees only past frames. We will state this in the first sentence |
| Results are clearly significant | Paired test over 40 speakers, p below 0.01 (illustration) |
| We will add all suggested experiments | We will add the MOS interval; the new corpus is outside this version |

## Output

```text
[Rebuttal] limit <from CMT or unknown>
[Concerns] n, ranked
[Answered with evidence] <list>
[Conceded] <list>
[Promises] each fits camera-ready: yes/no
```

## Reverify each cycle

- Window, length limit, new-result policy.
