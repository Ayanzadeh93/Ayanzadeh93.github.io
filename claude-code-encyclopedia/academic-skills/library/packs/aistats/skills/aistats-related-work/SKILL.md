---
name: aistats-related-work
description: Use when positioning an AISTATS paper across machine learning and statistics literatures, handling anonymous self-citation, citation style, preprints, concurrent work and dual submission. Does not fetch papers.
---

# AISTATS related work

## Two literatures, one section

AISTATS reviewers may come from either side. An estimator that machine learning papers introduced recently often has a decades-old relative in statistics: semiparametric efficiency, importance sampling, shrinkage, sequential testing, empirical processes. Missing the statistical ancestor is the more damaging omission here.

A search pass that helps:

1. Name your object in both vocabularies, for example off-policy evaluation and estimation under missing data.
2. Check Annals of Statistics, JRSS B, Biometrika, JASA and JMLR as well as the conference proceedings.
3. For each theorem, ask which known bound it improves and under identical assumptions or not.

## A comparison table that reviewers use

| Work | Assumptions | Guarantee | Computation |
|---|---|---|---|
| closest prior, cited | stronger tail condition | same rate | polynomial |
| second prior, cited | same | slower rate | linear |
| this paper | stated | stated | stated |

Fill it with the real entries and mark honestly where you are worse. A table in which your row wins every column invites a hunt for the hidden condition.

## Misattribution is checked twice

The conference's AI review lists misattributed related work among the factual problems it looks for, and has a section for references to add. Human guidelines list hallucinated references under low-quality content, and the desk-rejection FAQ says wrong or fabricated references generally lead to desk rejection. Open every cited paper. Check that it says what your sentence says it says, including which theorem and which setting.

## Self-citation under double-blind

The call permits self-citation if anonymity holds and offers three ways: omit it, replace the text with "removed for anonymous submission", or cite it in the third person like any other work. Third person usually serves reviewers best, since a removed key prior result cannot be assessed. Links that reveal authors or institution are not allowed.

## Citation style

Submissions may use author-year or numeric citations, used consistently. Accepted papers must switch to author-year. Writing with textual and parenthetical commands from the start avoids a painful pass later, since sentences such as "[3] show that" do not convert cleanly.

## Preprints and talks

Preprints and technical reports are not prior publication. Use a neutral format and never label a preprint as an AISTATS submission between the abstract deadline and the decisions. The call suggests, and the FAQ strongly encourages, not advertising it on social media or to the press. Talks are allowed if they do not identify the paper as a submission.

## Dual submission

No journal or proceedings publication beforehand, and no consideration at another conference during review. Workshop extended abstracts of up to four pages, or non-archival venues without proceedings, do not count.

## Output

```text
[Statistical ancestors] <cited / missing>
[Comparison table] present yes / no, honest weaknesses <list>
[Citations verified by opening] <n/total>
[Anonymity of self-citations] <method used>
[Style] numeric / author-year, camera-ready conversion planned
```

## Reverify each cycle

- Citation style rule and preprint advice.
