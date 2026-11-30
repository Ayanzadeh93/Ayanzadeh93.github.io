---
name: imc-topic-selection
description: Use when deciding whether a measurement study is an IMC full paper, short paper, or replicability study, and which cycle it can make. Tests vantage point, question, and lifetime of the result. Does not draft.
---

# IMC topic selection

Use this when there is data and before there is a title.

Call: https://conferences.sigcomm.org/imc/2027/cfp/

## A measurement is not yet a paper

IMC wants measurement-based research that improves the practice of network measurement, or shows something about a network, or both. A dataset is an opportunity. Finish three sentences:

1. *People who run, design, or regulate ___ believe ___.*
2. *From our vantage we can see ___, which nobody could see before because ___.*
3. *Therefore they should now ___, and this stays true until ___.*

The second sentence has to survive the question "is that the Internet, or is that your vantage point?" The third has to survive "and next year?"

## Five shapes that succeed

| Shape | Core | Dies from |
|---|---|---|
| Discovery | A behaviour nobody had noticed | One network, one week |
| Census | First count of something, with error | No ground truth for any part of it |
| Method | Others can now measure it | Validation only against itself |
| Reappraisal | An accepted result is wrong, or was true then | Contempt for the earlier authors |
| Use | A system or policy decision follows from data | The measurement is decoration |

The call names reappraisal of earlier empirical conclusions as in scope. It is the cheapest way to matter.

## Full or short

Full: up to 13 pages. Short: up to 6, for work that is less mature but shows exciting promise, **or** for results which do not merit a full submission. Vision, verification or update of an important result, or a new idea that challenges an assumption all fit. A paper of 6.2 pages is judged as a full paper. A short paper rejected here blocks its extension too: the waiting rule covers it.

## Replicability track

For results published at IMC or another top venue such as SIGCOMM, SIGMETRICS, USENIX, CCS. Replication has priority over reproduction. First a one-page expression of interest that states which paper, whether replicated or reproduced, what the community would learn, the approach and why it brings new insight. Due 13 January 2027, answer 10 February, then full submission with the spring deadline on invitation.

## Cycle

Cycle 1 closed on 17 November 2026. Cycle 2: register by 31 March, submit by 7 April 2027. Rejected from IMC 2026 Cycle 2 means not eligible for Cycle 1 of 2027, but eligible for Cycle 2. A rejection costs about a year, so submit the paper after its validation and not before.

## Neighbours

PAM for smaller or earlier measurement work. TMA. SIGCOMM and NSDI if a design is the point. SIGMETRICS for models. The Web Conference for web structure. USENIX Security, NDSS, and PETS when an attacker or a privacy harm is the subject. CoNEXT for networking broadly. IMC's own mark: the methodology section is read more closely than the results.

## Output

```text
[IMC fit] full / short / replicability EoI / elsewhere <venue>
[Believed today] <x> · [Seen from] <vantage> · [Not seen before because] <x>
[Vantage or Internet?] <check that separates them>
[Holds until] <x>
[Ground truth for] <part>
[Cycle] <n> · [Last IMC rejection] <cycle> -> eligible <yes/no>
```

## Reverify each cycle

- Waiting rule, page limits, replicability dates.
