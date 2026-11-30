---
name: eurosys-topic-selection
description: Use when deciding whether systems work is a EuroSys paper, which cycle it can make, and whether it is a system or an experience paper. Tests problem, idea, and proof. Does not format.
---

# EuroSys topic selection

Use this before the evaluation is designed.

Call: https://2027.eurosys.org/cfp.html

## What the committee says it weighs

Novelty, significance, interest, clarity, relevance, correctness. A good submission motivates a significant problem, proposes an interesting and compelling solution, and shows by rigorous evaluation the benefits **and limitations**, and its advantages over prior work. Limitations are in the sentence. A project that cannot say where it loses is not ready.

## Three sentences, then one number

1. *Someone running ___ at ___ cannot do ___, because ___.* The last blank is a mechanism, not "existing systems are slow".
2. *The thing others assumed and we do not is ___.* If nothing fits, the work is engineering of a known idea. It may still be an experience paper.
3. *This works only while ___ holds.* A workload property, a hardware ratio, a failure rate.

Then the number: how much of the total cost sits where you plan to work? Profile an unmodified, well-configured system before building. A stage that holds 9% of the time bounds the speedup at 1.1, and no design changes that.

## Areas named for 2027

Operating systems, distributed systems, cloud and datacenter, file and storage, networked systems, AI/ML systems, language support and runtimes, security and privacy, dependability, analysis and verification of systems, databases and data analytics, virtualization, mobile and pervasive, parallelism and multicore, real-time and embedded, and systems for emerging hardware such as quantum computing. Papers spanning communities are encouraged.

## Experience papers

They describe observations or lessons from a practical deployment. Conditions: general, supported by rigorous and quantitative analysis, likely useful to the community. Test each lesson by asking a colleague at another company whether it would change something there. A lesson that needs your org chart to make sense is not general.

## Which cycle

| | Spring | Fall |
|---|---|---|
| Title and abstract | 7 May 2026 | 17 September 2026 |
| Full paper | 14 May 2026 | 24 September 2026 |
| Answer | 21 August 2026 | 29 January 2027 |

Both 2027 deadlines had passed on the day of reading, and the 2028 site did not answer. Expect the same two seasons, and verify.

A rejection bars the paper from the **immediately following** cycle. Ask whether the paper would be better in four months. If yes, waiting costs four months and submitting early may cost a year.

## Neighbours

SOSP and OSDI for a larger idea. ATC for a useful system with less of one. NSDI when the network is the subject. FAST for storage. ASPLOS when the interface with hardware moves. MLSys when only model execution improves. VLDB or SIGMOD when the contribution is a query or a transaction. Middleware for the layer offered to programmers. SoCC for cloud operations. What marks EuroSys is a full system with a real evaluation, of any kind, with many kinds sitting in one room.

## Counting people

Each author may appear on at most three submissions in a cycle. A fourth may cause rejection without review. Large groups decide in advance which papers carry the shared author.

## Output

```text
[EuroSys fit] system / experience / elsewhere <venue>
[Cannot do ___ because] <mechanism> · [Assumption dropped] <x> · [Holds only while] <x>
[Share of cost attacked] <percent, measured on tuned system>
[Cycle] spring / fall · [Locked out?] <last EuroSys rejection, cycle>
[Submissions per author] <max>/3
```

## Reverify each cycle

- Both deadlines, the per-author limit, and the resubmission lock.
