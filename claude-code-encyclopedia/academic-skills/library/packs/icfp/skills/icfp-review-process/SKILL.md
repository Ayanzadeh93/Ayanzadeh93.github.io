---
name: icfp-review-process
description: Use when ICFP reviews, a conditional acceptance with mandatory revisions, or a rejection arrive. Reads by category and plans the second stage. Does not write the response.
---

# ICFP review process

Use this on 19 April, 7 May, and 11 June.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Two stages

First: relevance, correctness, significance, originality, clarity. Response. Then a set is **conditionally accepted** and all others rejected. There is no major revision. Second stage: have the mandatory revisions been adequately addressed? Final answer on 11 June.

Associate chairs bring in external and reserve reviewers when expertise is missing. Expect one reviewer who knows everything about your subject and one who knows nothing. Identities become visible to reviewers only after conditional acceptance and only for those papers.

## By category

| Category | A good review asks | Category error |
|---|---|---|
| Paper | Is it true, new, and why should I care | |
| Pearl | Was I instructed, was I entertained, where was I bored | "Not novel", "no evaluation" |
| Report | What did I learn about using FP | "No new results", "anecdotal" |

A category error is corrected by quoting the call: a pearl "is not required to report original research"; anecdotal evidence "will be acceptable provided it is well-argued".

## Expert and outsider

The outsider's review shows if the paper is accessible to a broad audience, which is a demand of the call. Treat their confusion as data. The expert's review shows truth. Order: expert's doubts first, then outsider's questions, then preferences.

Kinds of doubt: a law with a missing side condition (laziness, effects, totality), an axiom, distance between calculus and implementation, an encoding which makes the construct unnecessary, prior art, cost. Test each before answering. For the second and third look into your scripts.

## Mandatory and optional

Conditional acceptance contains a list. Expectation: feasible within a couple of weeks.

| Mandatory item | Place | Work | Changes a claim? | Evidence for reviewer |
|---|---|---|---|---|

Optional items: do those that improve. Report them after the mandatory ones.

If an item cannot be fulfilled as written, ask at once through HotCRP or the chairs' address. 1 June is firm.

## Rejection

Reports and pearls: JFP takes both kinds gladly, and the workshops are friendly. Papers: POPL in July, OOPSLA, ESOP, PLDI in November, CPP for formalizations. A rejected pearl rarely needs content. It needs to be shorter.

What to carry over: the sentence with which the outsider summarized the paper. If it is wrong, the first page is rewritten before anything else.

## Output

```text
[ICFP decision] conditional / final / reject · category <x>
[Expert doubts] side condition <n>, axiom <n>, distance <n>, encoding <n>, prior art <n>, cost <n>; tested <n>
[Outsider's summary] right / wrong
[Category errors] <n, quote>
[Mandatory] <n>, claims changed <n>, impossible <n, asked>
[Next] <venue, date>
```

## Reverify each cycle

- Stages, dates, and who sees identities.
