---
name: cikm-topic-selection
description: Use when deciding whether work fits CIKM and which track: full, short, applied, resource, or demo. Tests how it joins information retrieval, data, and knowledge. Does not prepare the PDF.
---

# CIKM topic selection

Use this to choose the track and the reader.

2026 call, the newest found on 29 November 2026: https://cikm2026.diag.uniroma1.it/full-research-papers/

## Three communities, one paper

CIKM brings together information retrieval, databases, and knowledge management, with AI and data science across them. Your reviewers may come from any. Locate the paper:

| | Retrieval | Data management | Knowledge |
|---|---|---|---|
| Object | Need, query, document | Table, stream, index, pipeline | Entity, relation, ontology, claim |
| Evidence | Judgments, users | Time, space, correctness | Coverage, accuracy, use |
| Typical flaw | Weak first stage | Toy scale | Quality never checked by people |

A CIKM paper touches at least two columns. "A retriever for knowledge graphs which answers within an index budget" touches three. "A better loss for dense retrieval" touches one, so consider SIGIR.

Write one sentence for each column you touch, saying what that community learns. An empty sentence means a reviewer with nothing to like.

## Tracks, 2026

| Track | Length | Note |
|---|---|---|
| Full research | 10 with appendices, 2 of references | Innovative, significant, reproducible |
| Short research | 4 with appendix, references and disclosure unlimited | Ongoing, concise. Suited to posters |
| Applied research | see its call | Deployed or practical |
| Resource | see its call | Data, software, benchmarks |
| Demo, PhD symposium, industry day, competition | see calls | |

Talk times in 2026 hint at the weight: full 15 minutes, applied 10, resource 7, all with questions.

The same work may not go to two tracks.

## Recently welcome

The 2026 topics name retrieval-augmented generation, agents for information tasks, foundation models, evaluation with models as judges, resource-efficient AI, and generative AI for data management. A paper in these areas competes with many. The way to stand out is the second column: what happens to the index, the pipeline, the provenance, or the knowledge base.

## Other desks

SIGIR, ECIR, WSDM for retrieval. SIGMOD, VLDB, ICDE, EDBT for data. KDD, ICDM for mining. ISWC, ESWC for knowledge graphs. RecSys for recommendation. ACL venues for language.

## Output

```text
[CIKM fit] track <x> / elsewhere <venue>
[Columns touched] <2 or 3>, sentence for each
[Reviewer with nothing to like] <community or none>
[Distinctive second column] <x>
[Not in two tracks] yes
[Author willing to review] <name>
```

## Reverify each cycle

- Tracks and lengths, and the next edition's call.
