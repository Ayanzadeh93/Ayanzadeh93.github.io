---
name: wsdm-related-work
description: Use when comparing a WSDM paper with search, mining, recommendation, and agent literature. Aligns collections, budgets, and dates, and cites safely. Does not design studies.
---

# WSDM related work

Use this for the comparison and the reference list.

Call: https://www.wsdm-conference.org/2027/cffp.html

## Read across four communities

The same idea has different names in IR, data mining, NLP, and social computing. Search each with its own words: "query reformulation", "user intent modelling", "instruction rewriting", "information needs". Record the query strings. A reviewer from the neighbouring community will know the paper you missed.

Then go forward from the two closest papers through citations in the last eighteen months, and read ACL-family and arXiv work on agents, where a year is a long time.

## Align before comparing

| Dimension | Trap |
|---|---|
| Collection version | Two releases under one name |
| Candidate set | Reranking 100 against reranking 1000 |
| First stage | Their retriever is stronger than yours |
| Judgments | Holes: unjudged counted as not relevant |
| Training data | Same generator as the test |
| Model size | 70B against 110M |
| Date of a live service | The baseline changed last month |
| Metric cut-off | @10 against @20, implementation differences |

Compute metrics with one tool for all systems. If you copy a number from a paper, mark it as copied.

## Group by assumption

Sort by what each method needs: clicks, labels, text, graph, a model with known training data, an environment to act in. The gap you fill should appear as an empty cell. A list ordered by year has no empty cell.

## Originality rules

Concurrent submission elsewhere is not allowed, nor is work published or accepted at a peer-reviewed venue with proceedings. Preprints and talks at venues without formal proceedings are allowed. If an earlier version or code is online under your names, do not link this submission to it, and take extra care with titles and system names.

Self-citation: third person. The call says that a PDF should not include citations or discussion that would make authorship apparent. So "we extend our system [7]" fails. "Smith et al. [7] propose ..., which we extend" is the usual form, and if even that is transparent, shorten the discussion to what any reader would write.

Self-plagiarism counts too. Method text reused from your earlier paper must be rewritten or quoted.

## Invented references

Open each one. Language models write plausible titles in this field especially well, because the titles are so alike.

## Output

```text
[WSDM related work] communities searched <IR, DM, NLP, social>, queries saved: yes/no
[Closest] <paper> -> difference in assumption
[Aligned dimensions] <n of 8>, copied numbers marked: yes/no
[Empty cell] <what nobody had>
[Online versions] linked to submission: no
[References opened] <n of n>
```

## Reverify each cycle

- Originality, preprint, and citation wording.
