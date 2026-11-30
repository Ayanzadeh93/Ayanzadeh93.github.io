---
name: cikm-reproducibility
description: Use when recording CIKM pipelines that mix corpora, indexes, knowledge bases, prompts, and labels. Tracks lineage and GenAI use for the required disclosure. Does not publish anything.
---

# CIKM reproducibility

Use this as the project's memory. The call asks for reproducible research, and the disclosure asks for all GenAI use in all stages. One log can serve both.

Policies: https://cikm2026.diag.uniroma1.it/policies-and-information/

## Lineage

Treat every file as produced by a step from other files. A small manifest per step is enough:

```text
step       | inputs (hash)      | code (commit) | parameters | model/tool, version, date | outputs (hash) | by whom/what
crawl      |                    |               | window     |                           | pages.warc     | script
chunk      | pages.warc         | a1b2c3        | 512/64     |                           | chunks.jsonl   | script
embed      | chunks.jsonl       | a1b2c3        | batch      | encoder X, 2026-02        | vec.bin        | GPU
label      | pairs.tsv          |               | guide v3   | 2 people; LLM pre-label   | gold.tsv       | people
```

The column "model/tool, version, date" is the source of the disclosure table. Filter it, group by stage, and the section writes itself.

Rule: no hand edits of outputs. A correction is a step, with a file of corrections.

## Index cards

Name, engine and version, parameters, build time, size, corpus hash, date. Approximate indexes: seed and the measured recall against exact search. A rebuilt index with other threads can rank differently.

## Knowledge snapshots

Dump date, filter, number of entities and statements, ontology version, and any reconciliation. Public graphs change daily. "Wikidata" is not a dataset, a dump is.

## Prompts and replies

Prompts as files with versions. All replies kept, keyed by hash of model, settings, and prompt. Failures and refusals count. Money per run. Retired models noted.

## Labels

Guide with versions, examples that changed it, rater codes, raw labels before adjudication, time per item, pay, approval. If a model pre-labelled, keep its label next to the person's, since anchoring is measurable.

## From log to table

A script reads results and writes the paper's tables with significance marks. Store per-query and per-item values. For each number in the abstract, a path to a manifest row.

## Two repeats

1. Yourself, on another machine, from chunks to the main table.
2. A colleague, from stored results to tables.

Write down differences. Approximate search and sampled decoding cause most of them. Give tolerances.

## Output

```text
[CIKM record] steps <n>, with manifest <n>, hand edits none
[GenAI column] rows <n> -> disclosure stages <n of 6>
[Index] recall vs exact <x>, seed
[Snapshots] <source: dump date, size>
[Replies stored] <n>, failures counted
[Labels] raw kept, pre-label kept: yes/no
[Repeats] own <diff>, colleague <diff>
```

## Reverify each cycle

- Scope of the disclosure and the data rules of your sources.
