---
name: fast-topic-selection
description: Use when deciding whether storage work fits FAST, as long, short, or deployed-systems paper. Tests what happens to the data over time. Does not format the PDF.
---

# FAST topic selection

Use this before drafting. FAST reads "storage" broadly, so the question is seldom the topic and nearly always the claim.

FAST '27 call: https://www.usenix.org/conference/fast27/call-for-papers · FAST '28 page: https://www.usenix.org/conference/fast28

## Follow a byte

Say what your work changes in the life of one byte: how it arrives, where it waits, how it is copied, how it is found, what protects it, when it is moved, how it dies. Then say what fails today at that point, on which device, under which load. If no byte has a different life after your work, it may be a networking, database, or scheduling paper.

The call names file systems, caching, consistency, erasure coding, verification, deduplication, QoS, power, reliability, search, security, governance and sovereignty, formats, AI-driven management, archival, key-value stores, data lakes, storage for AI and science, edge, disaggregation, parallel I/O, hyperconvergence, memory hierarchies, and new media such as DNA and glass, plus workload studies.

## Three kinds of paper

| | Long | Short | Deployed system |
|---|---|---|---|
| Pages | 12 | 6 | 12, or 6 if also short |
| Title prefix | none | `Short Paper: ` | `Deployed System: ` |
| Checkbox | no | yes | yes |
| Must have | Problem, solution, benefits and drawbacks | The same, complete, in a smaller contribution | Lessons from production, with evidence |
| Need novelty | Yes | Yes | No. Useful guidance instead |
| Anonymity | Authors and implied identity hidden | Same | Authors hidden, product and company may be named |
| Not for | | Early work, which the call sends to workshops such as HotStorage | Small testbeds in place of production |

A paper is judged only in the category it enters. If it is both short and deployed, use both prefixes and both boxes.

## What a good one does, in the call's terms

Addresses a significant problem. Presents a compelling solution. Shows benefits **and drawbacks**. Draws conclusions by sound experiments. Says clearly what was done. Says clearly what is new. The fourth word, drawbacks, rejects papers: name yours now.

Work on new and unexplored problems is encouraged. So are papers that disprove assumptions, if evidence comes from production.

## Other desks

| Centre | Desk |
|---|---|
| Whole operating system or cluster | OSDI, SOSP, EuroSys, ATC |
| Query processing or transactions | SIGMOD, VLDB, CIDR |
| Device physics or controller design | MICRO, HPCA, ISCA, DAC |
| HPC I/O at full scale | SC, HPDC, MSST |
| Cache algorithms with bounds | SIGMETRICS, SPAA |
| An idea with a prototype's first hour | HotStorage |
| Security of storage | USENIX Security, CCS |

## Output

```text
[FAST fit] long / short / deployed / short+deployed / elsewhere <venue>
[Byte] arrives, waits, copied, found, protected, moved, dies: <changed at>
[Today's failure] <device, load, number>
[Drawback] <one, measured or not>
[Prefix and checkbox] <text>
```

## Reverify each cycle

- Categories and prefixes, and the FAST '28 call, which was not public when this was read.
