---
name: ches-topic-selection
description: Use when deciding whether work on cryptographic implementations, attacks, countermeasures, or tools fits CHES, as article, SoK, or Long Paper, and in which issue. Does not draft.
---

# CHES topic selection

Use this with the device, the code, or the trace on the table.

Call: https://ches.iacr.org/2027/callforpapers.php

## What the venue is

Design **and** analysis of cryptographic hardware and software implementations, between the cryptographic and the engineering communities. Work belongs here when the implementation is the subject: a different microarchitecture, power rail, compiler, or gate changes the result.

| If the contribution is | Ask | Else |
|---|---|---|
| Faster, smaller, lower power | Against the best published on the same target, with the same security level and the same countermeasures? | Engineering note |
| Attack | On which real or realistic target, by whom, at what cost, and what does one learn for the next target? | Report to the vendor |
| Countermeasure | In which leakage or fault model, at what overhead, tested how, and what remains? | Claim without a model |
| Tool or formal method | Which bug does it find, or which class does it exclude, on others' code? | Prototype |
| PUF, TRNG | Entropy claim under which physical model, across devices, temperature, age? | Single-board curiosity |
| Post-quantum, FHE, ZK engineering | What is transferable beyond the one parameter set? | Benchmark |
| Data set | Who can do something tomorrow that they cannot today? | Archive |
| SoK | Which insight or questioned assumption is added? | Survey |

SoK papers must provide significant added value beyond prior work, and have "SoK: " prepended to the title.

## Transfer

Reviewers come from twelve targets other than yours. Write one sentence: *On another chip, scheme, or bench this would still hold, because ...* If it ends with "because the attack is similar", the paper is a case study, and the case has to be important.

## Issue

Four per volume. 2027/3: 15 January 2027. 2027/4: 15 April 2027. The dates are marked tentative. Papers accepted between 15 July of one year and 15 July of the next are presented at CHES of the latter year: for 2027, 6 to 9 September in Cancún.

Since rejection closes the venue for about a year and five outcomes exist, the question is not "can we make January" but "is the weakest experiment done".

## Long Paper

Exceptional. Up to 40 pages if additional proofs or experimental results are essential. Pre-approval by mail at least a week before, with number of extra pages, justification, and a draft.

## Neighbours

CRYPTO, Eurocrypt, Asiacrypt, TCC for theory. CCS, USENIX Security, IEEE S&P, NDSS if the system is larger than the cryptography. COSADE, FDTC, CARDIS, HOST, SPACE by subject. FSE and ToSC for symmetric design. DAC, DATE, FCCM, FPGA if cryptography is only the load. PQCrypto, RWC for practice.

## Output

```text
[CHES fit] design / attack / countermeasure / tool / physical / data set / SoK / elsewhere <venue>
[Implementation matters because] <x> · [Transfers because] <x>
[Weakest experiment] <x>, done <y/n>
[Issue] 2027/<n>, due <date> · [Pages] 20 / Long Paper approval by <date>
[Last TCHES outcome] <none / x in issue y> -> allowed <when>
```

## Reverify each cycle

- Dates marked tentative, topics, Long Paper rule.
