---
name: icwsm-writing-style
description: Use when writing an ICWSM paper for a mixed readership of computer and social scientists: research questions, construct definitions, careful causal language and respectful description of users. Does not format.
---

# ICWSM writing style

## Two readers on the program committee

A computer scientist wants to know what was computed and how well. A sociologist wants to know what the measured thing means and for whom. Write so that neither has to guess.

## Open with questions about the world

Put research questions on page one in plain terms. "RQ1: After a platform labels a post, do replies to it become less hostile than replies to comparable unlabeled posts?" is reviewable. "We study the effect of labels using deep learning" is not.

## Define constructs before measuring them

| Draft term | What a reviewer needs |
|---|---|
| toxicity | the definition, the classifier, its error on your data |
| polarization | affective, ideological or network separation, and the measure |
| misinformation | who judged it false and at what unit: claim, link or account |
| community | subreddit, follower cluster, hashtag users: choose |
| engagement | which actions, over what window |
| influence | exposure, adoption or attention |

## Match verbs to the design

Observational traces support "is associated with". "Leads to" or "reduces" needs an experiment or a quasi-experimental design whose assumptions you state. If the title says "effect", the method section owes an identification argument.

## Write about people with care

Describe accounts and groups without mocking them. Avoid quoting posts verbatim when a search would find the author; paraphrase and say that you did. Say "accounts we classified as bots" and not "bots" when a classifier decided.

## Space is shared with references

References count in the 11 pages, with 8 recommended. A thorough bibliography can take two pages, so budget about nine for text if you use the maximum.

| Section | Pages (suggestion) |
|---|---|
| Introduction and questions | 1.5 |
| Related work | 1 |
| Data | 1.25 |
| Method | 1.5 |
| Results | 2.5 |
| Discussion, limits, ethics | 1.25 |

## A discussion section that earns trust

State what the platform, language, period and sampling exclude. Then say what a platform designer, moderator, policymaker or researcher could do with the result, without stretching beyond the data.

## Declaring generative tools

Any use of generative AI for text, tables, graphs, code, data, citations or other content goes in the Acknowledgements section, naming the tool and the areas. Spelling and grammar checks, translation tools and reference managers need no disclosure; when unsure, disclose. Note that funding acknowledgments are removed at review, so make sure that the tool disclosure is still present and identifies nobody.

## Output

```text
[RQs] <list>, answerable yes / no
[Constructs] <term: definition, measure>
[Causal verbs unsupported] <sentences>
[Quoted posts that are searchable] <list>
[AI disclosure] present / not needed
```

## Reverify each cycle

- Disclosure wording and page recommendation.
