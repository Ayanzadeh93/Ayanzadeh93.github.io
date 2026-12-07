---
name: msr-writing-style
description: Use when drafting an MSR paper so that sampling, filters, measures and claims are readable and correctly scoped. Does not design the analysis or check formatting.
---

# MSR writing style

## The reviewer's five boxes

The technical track lists soundness, relevance, novelty, presentation and replicability. Relevance there means arguing that a real knowledge gap or practical problem is addressed; novelty does not discourage a well-motivated replication.

## Introduction in four moves

1. The decision or belief at stake, held by a named group: maintainers, registry operators, reviewers.
2. What the existing evidence cannot tell them.
3. What you mined, in one sentence with counts and time window.
4. The two or three findings with their numbers.

## The data funnel

Show it early, as a small table. Illustrative values:

| Step | Repositories | Pull requests |
|---|---|---|
| Candidate query | 12,400 | 1,930,000 |
| Drop forks and mirrors | 9,100 | 1,610,000 |
| At least 50 merged PRs | 2,300 | 1,340,000 |
| Drop bot authors | 2,300 | 990,000 |

Each row needs a reason in the text. Readers learn more about your claim's reach from this table than from a paragraph of adjectives.

## Words that overreach in mining papers

| Written | Safer when you only observed |
|---|---|
| causes, leads to, improves | is associated with |
| developers believe | commit messages mention |
| bugs | issues labelled bug, or commits matching a fix pattern |
| open source projects | the sampled projects, with the sampling rule |
| abandoned | no commit for n months |
| AI-written | carries a tool signature, or labelled by your classifier |

## Report magnitude

With a million rows almost everything is significant. Lead with the size of the difference in units a maintainer cares about: hours to first review, share of releases reverted. Give an effect size and an interval; keep p values in the table.

## Findings boxes

One per question, two sentences, with a scope clause: "In the 2,300 sampled projects, ...". Follow with an implication that names who could act and how. "Researchers should study this further" is not an implication.

## Space, as a suggestion

Introduction 1.25 pages, background and related work 1, data and method 2.5, results 3.5, discussion 1, threats and data statement 0.75. Work-in-progress papers should spend more than half of four pages on the idea and why it is contestable, since the call asks them to discuss controversial or thought-provoking ideas.

## Required statement

Every technical submission carries a data availability statement. Give it its own heading before the references so nobody has to hunt.

## Showcase prose

Describe, do not sell. A dataset paper reads like documentation with motivation: source, collection method and provenance, storage and schema, past uses with citations, originality and similar sets, future questions, improvements, limitations.

## Output

```text
[Stakeholder and decision] <one line>
[Funnel table] present / missing
[Verb audit] <sentence -> rewrite>
[Findings] <box text with scope and number>
```

## Reverify each cycle

- Criteria wording and required sections.
