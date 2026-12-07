---
name: icdar-topic-selection
description: Use when judging whether document work belongs at ICDAR 2027 as a conference paper, journal track item, competition report or elsewhere such as CVPR, ACL or DAS. Does not draft.
---

# ICDAR topic selection

ICDAR is the main conference on document analysis and recognition, run in the IAPR community. The 21st edition is an in-person event in Kuala Lumpur from 18 to 22 August 2027, expecting about 450 participants.

Call: https://icdar2027.org/call-for-papers

## Is the document the object of study?

The test that matters: would your contribution change if the input stopped being a document? A text spotter that exploits reading order, a table recogniser that reasons over ruling lines and merged cells, or a verifier that models how a signature is drawn all depend on what documents are. A detector benchmarked on pages alongside street furniture does not.

## Topics named in the call

Grouped here for convenience; the call's list is flat and not exhaustive.

| Cluster | Examples from the list |
|---|---|
| Page and structure | Image processing, physical and logical layout, tables and formulas, graphics |
| Reading | Text and symbol, handwriting, scene text, mobile and pen based |
| Understanding | Semantics, classification, NLP for document images, summarisation and translation, reasoning models |
| Access | Indexing and retrieval, literature search, human document interaction |
| Trust | Forensics and provenance, signature verification, privacy and security |
| Generation and resources | Synthesis, text and document image generation, benchmarks and datasets |
| New model families | Foundation models, multimodal LLMs, agents for document AI |
| Domains | Historical, medical, office, multimedia |

## Routes

| Work | Route |
|---|---|
| Complete method or study within 17 pages | Conference paper, abstract 26 February 2027 |
| Longer study wanting journal review | IJDAR journal track; its first deadline was 15 November 2026 and has passed |
| A shared benchmark you ran | Competition report; proposals closed on 15 November 2026, so only accepted competitions apply |
| A journal version of a conference paper, or a survey | IJDAR's regular process, not the journal track |

If you sent a paper to the journal track, do not submit the same paper to the conference.

## Other homes

| Emphasis | Consider |
|---|---|
| General visual recognition | CVPR, ICCV, ECCV, WACV |
| Text understanding once transcribed | ACL, EMNLP |
| Working systems and practitioner lessons in document processing | DAS |
| Handwriting as its own subject | ICFHR or later handwriting events |

These are audience judgments. ICDAR's strength is that reviewers know degraded scans, historical scripts and layout metrics first hand.

## Foundation model papers

The call lists them, which also means competition for attention. A paper that prompts a general model on a document benchmark and reports the score will struggle. One that shows which document properties break it, why, and what repairs it, has something to say: small print lost to input resizing, reading order errors in multi-column pages, invented values in empty table cells.

## Datasets as contributions

Gold standard benchmarks and datasets are a listed topic. Expect questions on provenance, rights, annotation guidelines, agreement between annotators and what the set measures that existing ones do not.

## Output

```text
[ICDAR fit] strong / possible / elsewhere
[Document property used] <one sentence>
[Route] conference / competition report / journal (closed) / other
[Topic] <from the call>
```

## Reverify each cycle

- Topic list, journal track dates, whether the track recurs.
