---
name: wsdm-topic-selection
description: Use when deciding whether work belongs at WSDM, as full paper, short paper, or with Findings in mind. Tests the Web object and the method's reach. Does not format anything.
---

# WSDM topic selection

Use this before the abstract. Authors are locked at the abstract deadline, so the question "is this a WSDM paper?" also decides who is on it.

Call: https://www.wsdm-conference.org/2027/cffp.html · Short papers: https://www.wsdm-conference.org/2027/cfsp.html

## What has to be about the Web

WSDM covers search and data mining on the Web and Social Web. Papers not related to the theme are desk-rejected. Test by naming the object:

- a Web corpus, log, graph, feed, or market
- the people who search, post, buy, or are ranked there
- an agent that reads or acts there
- a system that has to serve it at that size

"A transformer evaluated on MovieLens" names none of these. "Sessions in which people abandon a generated answer" names one. The 2027 topic list has an area for foundation models and agentic systems, including web agents, memory, and evaluation with models. Being in the list is not enough. Ask what is learned about the Web.

## Three shapes

| | Full | Short | Findings |
|---|---|---|---|
| Pages | 9 | 4 | as submitted |
| Enter by | Full call | Its own call, later date | Nothing. Considered automatically |
| Contribution | Novel, deep, with impact | Focused, may be narrower or preliminary but validated | Sound and useful, incremental, specialized, resource, or negative result |
| Presented | Oral or poster | per program | Poster only |
| Author cap | 10 per author | 10 per author, counted apart | |

Decide with co-authors now whether a Findings offer would be accepted. The decision must be made after notification, quickly, by people who may disagree.

## Choosing between neighbours

| If the new thing is | Ask about |
|---|---|
| A retrieval model or test collection | SIGIR, ECIR, ICTIR |
| The Web as a society or a platform | The Web Conference, ICWSM |
| A mining method with any data | KDD, ICDM, SDM |
| Recommendation, evaluated for people | RecSys, UMAP |
| Language modelling, with search as one task | ACL venues |
| Interfaces for seeking information | CHIIR, CHI |
| Systems for serving an index | SIGMOD, VLDB, or WSDM if Web load is the point |

## Red flags

1. The only data is private, and nothing public supports the claim.
2. The contribution is a prompt.
3. The baseline list stops three years ago.
4. A negative social effect is obvious and you have not thought about it: the paper needs a section on it.
5. One of the authors is already on ten.

## Output

```text
[WSDM fit] full / short / elsewhere: <venue>
[Web object] <corpus, people, agent, system>
[Learned about the Web] <sentence>
[Findings offer] would commit / would withdraw, agreed by <names>
[Public evidence] <dataset or none>
[Author caps] <max count of any author> of 10
```

## Reverify each cycle

- Topic areas, caps, and whether Findings continues.
