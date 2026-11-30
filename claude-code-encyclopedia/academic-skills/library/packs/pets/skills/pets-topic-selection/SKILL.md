---
name: pets-topic-selection
description: Use when deciding whether privacy work fits PoPETs scope as refined for 2027, choosing article or SoK, and picking one of four issues. Guards against quick rejection. Does not write.
---

# PETS topic selection

Use this to pass a gate which other venues do not have: one chair and the co-chairs read every paper for scope.

Call: https://petsymposium.org/cfp27.php · Authors: https://petsymposium.org/authors-2027.php

## The test on page 1

"The first page must clearly state how the work is relevant to real-world privacy applications." Try to fill it in:

```text
<People> use <system> to <do something>. Today <party> can learn <what> because <mechanism>.
With <our contribution> that party learns <less, how much>, at a cost of <x>, and it fits
into <existing system, standard, or practice> at <place>.
```

For work that attacks, measures, or studies people, the last two lines change: what protection exists and what should now be changed, by whom.

## Out of scope, as the call names it

| Draft | Why it fails | What could save it |
|---|---|---|
| A faster primitive motivated by private messaging, measured alone | Not connected to the application | Integrate it in one, measure there |
| Better accuracy under differential privacy on MNIST or CIFAR | Data not privacy relevant | Relevant data, or a well-marked paragraph that explains why results carry over |
| Synthetic data only | Same | Same paragraph, argued |
| A classifier for a dataset which happens to contain medical records | Privacy as a superficial domain | A privacy question |
| General security | Nothing about privacy | Another venue |
| A survey | No new insight | SoK with a framework, gaps, or challenged assumptions |

A substantial portion of the paper has to be practical or applied. Count pages: if fewer than three of the twelve concern the real application, expect the quick review to notice.

## SoK

Existing knowledge under a common light (adversary, requirements, functionality), with new insight, gaps, or challenges to belief. Title contains "SoK:" and the box in the form is ticked.

## Which issue

Issue 3 closes on 30 November 2026, Issue 4 on 28 February 2027. Firm, AoE. A paper in Issue 4 is presented in the same symposium, 19 to 24 July 2027 in Delft. Four deadlines a year mean there is no reason to send an unfinished paper: waiting costs three months, rejection costs a full issue more.

An author may have at most four submissions per issue (from Issue 3). Exceeding it rejects **all**.

## Neighbours

USENIX Security, CCS, IEEE S&P, NDSS for security with privacy consequences. SOUPS, CHI, CSCW for people first. Crypto and Eurocrypt for primitives. SaTML, NeurIPS for learning. IMC for measurement as such. FAccT and law journals for norms. EuroS&P. PoPETs' own mark: technology against surveillance and data collection, taken seriously with its users, law, and deployment.

## Output

```text
[PETS scope] article / SoK / elsewhere <venue>
[Page-1 statement] people, system, party, learns, after, cost, fits into
[Applied pages] <n of 12>
[Data] privacy relevant / extrapolation paragraph <argument>
[Issue] <n>, due <date> · [Last PoPETs rejection] issue <n> -> eligible <issue>
[Per author] <n>/4
```

## Reverify each cycle

- Scope text, which is refined yearly, issue dates, and the limit per author.
