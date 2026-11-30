---
name: cikm-writing-style
description: Use when writing CIKM prose for readers from three communities, including the required GenAI Usage Disclosure section. Does not count pages.
---

# CIKM writing style

Use this for wording and for the disclosure.

Policies: https://cikm2026.diag.uniroma1.it/policies-and-information/

## A record that goes wrong

Open with one item passing through the system: a question, a row, a fact. Show input, what today's system returns, and what it should. Each community must see its own failure in it: the wrong document, the stale row, the unsupported fact. Then one sentence on frequency.

## Define once, for three readers

Same word, three meanings:

| Word | Retrieval | Data | Knowledge |
|---|---|---|---|
| Query | Text of a need | Formal expression | Graph pattern |
| Index | Inverted or vector | B-tree and others | Entity catalogue |
| Precision | Share of relevant in the list | Of matches | Of facts |
| Schema | seldom | Table design | Ontology |
| Grounding | Passage behind a claim | Lineage | Link to entity |
| Update | New documents | Transactions | Revision of facts |
| Scale | Documents, queries per second | Bytes, rows | Triples, types |

Use a small box of definitions on page 2. It costs ten lines and prevents a low score from confusion.

## Claims in sentences

Each contribution: task, condition, measure, comparison, cost. "On multi-hop questions over a changing catalogue, our index keeps answers current within a minute at 1.3 times the storage of the static one, and loses 2 points of recall." Use yours. A claim with a cost is believed more than one without.

## GenAI Usage Disclosure

Required of all submissions. The section stands at the end of the limited pages, right before the references, is called **GenAI Usage Disclosure**, gives full disclosure of all use of GenAI tools in all stages of the research, including code and data, and the writing, and does not count toward the limit. A paper that used none still needs the section: say so.

Structure:

| Stage | Tool, version, dates | Used for | Checked how |
|---|---|---|---|
| Idea, literature | | | |
| Data creation, labels | | | |
| Code | | | |
| Experiments, judging | | | |
| Analysis, figures | | | |
| Writing, editing | | | |

Keep a log from the first day, since memory in May is poor. Models that are the subject of the study are described in the method. The section points there. Remain anonymous: no account names, no institution's private tool by name.

CIKM asks for writing use as well. Other venues now do not. Follow this one's rule.

## Output

```text
[CIKM prose] <section>
[Opening item] failure visible to retrieval / data / knowledge
[Definitions box] words <list>
[Claims] task, condition, measure, comparison, cost: <n of n>
[GenAI Usage Disclosure] six stages filled, anonymous, before references
```

## Reverify each cycle

- The section's title, place, and scope.
