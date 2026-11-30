---
name: conext-writing-style
description: Use when writing or tightening CoNEXT prose for PACMNET readers. Frames the problem on a path, states who deploys, and drafts the ethics statement. Does not compute page limits.
---

# CoNEXT writing style

Use this for sentences.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## Put the reader on the path

Networking readers want to know where they are standing. Name the sender, the bottleneck, the receiver, and who owns each. A drawing with those four and one misbehaving packet explains more than two paragraphs.

Open with an observation that has a number and a place: "In 14% of the sessions we captured at a mobile carrier, the second flow never leaves slow start." Use your own measurement. Follow with why current mechanisms permit it. Then your change, in one sentence, with the party that makes it.

## Say who deploys

For each mechanism write: changed at the sender, receiver, middle, or controller; useful with one adopter or needing many; what happens when the other side does not know about it; what an attacker gains. Reviewers ask these four first. Answer them before section 3.

## Words with meanings

| Term | Say which |
|---|---|
| Latency | One-way, round trip, or flow completion; at which percentile |
| Throughput | Goodput or wire, at which layer |
| Fair | Which index, between which flows, over how long |
| Real traffic | Trace, replay, or live, with its date |
| Deployed | How many users, for how long, behind a flag or not |
| Line rate | Packet size, ports, and features enabled |
| Overhead | CPU, bytes, or added delay |

## The ethics statement

All papers need one. In limited cases a sentence is enough: "This work uses synthetic traffic on an isolated testbed and raises no ethical issues." If people or sensitive data are involved (user traffic, social network data, censorship evasion), discuss them:

- what was collected, what was dropped, how long it was kept
- who could be harmed, including people who did not consent
- how scanning or probing load was limited and how to opt out
- approval, described without naming the board in review
- what you decided not to do

An approval is worth mentioning and is not the end. The committee judges the ethics itself. The call points to the Menlo Report and the ACM policy.

## Generated text

Phrases and sentences: a footnote saying they were generated. Larger text, graphics, or other content: an appendix entry naming what was generated and the tools with versions. Not following the guideline can lead to rejection.

## Journal article, conference talk

PACMNET is read by people who were not in the room. Expand abbreviations once, date every measurement, and write limitations that will still make sense in five years.

## Output

```text
[CoNEXT prose] <section>
[Path named] sender, bottleneck, receiver, owners: yes/no
[Deployment answers] who, how many adopters, unaware peer, attacker: <done or open>
[Vague terms fixed] <term -> definition>
[Ethics] one sentence / full, covers <list>
[AI disclosure] footnote / appendix / not used
```

## Reverify each cycle

- The ethics and generative AI sections, which are the parts most often revised.
