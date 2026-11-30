---
name: conext-topic-selection
description: Use when deciding whether work belongs at CoNEXT, as a long or short paper, and at which of the two PACMNET deadlines. Tests the networking message. Does not write or format the paper.
---

# CoNEXT topic selection

Use this before opening a template. A wrong choice is expensive here, because one rejection closes CoNEXT to the paper for a year.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## Does the network matter?

The call says the focus is networking and its impact on networked applications. Two exclusions are written down:

- **Physical layer alone.** A wireless paper that does not consider the effect on the network, such as a quantified performance benefit or deployment challenges, is out of scope.
- **AI without a networking message.** AI work is welcome with a critical analysis of advantages and disadvantages and a clear take-home for networking.

So complete this line: "An operator, a protocol designer, or an application developer who reads this will now ___ instead of ___." If the blanks can only be filled with a model name or a modulation, the paper is not here yet.

## What else the call invites

Novel experimentation. Creative use of network data beyond communication. Experience at scale with lessons. Reproducibility studies. Papers that refute published results. Internet economics and policy. Topics outside the list that stretch networking. A refutation is a real option and few venues say so, but start from the original authors' setup.

## Long or short

| Choose | When | Wrong reason |
|---|---|---|
| Long, 16 pages | Several mechanisms or settings are needed to believe it | You wrote a lot |
| Short, 10 pages | One idea, one convincing experiment, same excellence | The evaluation failed to finish |

Short papers are read with a more open mind about the scope of evaluation and the breadth of topic, not about correctness. Positions, critiques, and ideas not yet complete are sent to HotNets by name.

## Which deadline

| | December 2026 | June 2027 |
|---|---|---|
| Register | 27 November, already past when this was read | 28 May |
| Paper | 4 December | 4 June |
| Published, if accepted at once | June 2027 issue | December 2027 issue |

Choose June unless the paper is finished and registered. A December rejection, even early, blocks June: 12 months count from the initial submission.

## Elsewhere

| The contribution | Desk |
|---|---|
| A measurement, and what it shows is the point | IMC |
| Production-scale system | NSDI, SIGCOMM |
| Radio, sensing, spectrum | MobiCom, SenSys |
| Queueing or learning theory with a network example | SIGMETRICS |
| Traffic engineering at one operator, incremental | CNSM, NOMS, or a journal |
| Early idea that needs argument | HotNets |

## Output

```text
[CoNEXT fit] long / short / elsewhere: <venue>
[Reader will now] <do X instead of Y>
[Excluded?] PHY only: yes/no · AI without a network message: yes/no
[Deadline] June / December, 12-month clock ends <date>
[Evidence that decides it] <one experiment>
```

## Reverify each cycle

- Dates, the two exclusions, and the 12-month rule.
- Chairs invite scope questions before submission. Ask early.
