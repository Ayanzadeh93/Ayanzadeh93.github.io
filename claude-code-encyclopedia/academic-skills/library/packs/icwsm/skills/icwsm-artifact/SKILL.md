---
name: icwsm-artifact
description: Use when preparing an ICWSM dataset paper or demo, or a data and code release beside a full paper: DOI, FAIR documentation, access conditions and a working interface. Does not assess legality.
---

# ICWSM artifact

## Dataset papers

A January-round type, 2 to 10 pages plus the checklist, single-blind, accept or reject with no revision round. The page requires:

- a DOI indexing the dataset, from Zenodo, Dataverse or another data-sharing service;
- a link to the actual data;
- a thorough description of content and structure;
- discussion of data quality and collection method;
- analysis of potential research uses;
- documentation following FAIR principles: findable, accessible, interoperable, reusable.

The publication line in that section of the submit page speaks of accepted demo papers, which looks like a copy error; the general publication section says dataset papers appear in the proceedings.

## FAIR, made concrete

| Principle | For a social dataset |
|---|---|
| Findable | DOI, descriptive title, keywords, version number |
| Accessible | stated route; if restricted, who qualifies and how to ask |
| Interoperable | open formats, a data dictionary, UTC timestamps, language codes |
| Reusable | licence or terms, provenance, known biases, what not to use it for |

The table entries are suggestions on meeting the principles.

## Data card skeleton

```text
name, version, DOI
unit of record; fields with types
platform, collection method, dates
sampling frame and exclusions
labels, codebook, agreement
people: consent basis, pseudonymisation, takedown contact
terms of use; prohibited uses
maintenance: who, until when
```

## Before you mint the DOI

A DOI points at a fixed version, so check for direct identifiers, searchable text, precise locations and links back to profiles. Decide how someone asks for removal and what you do when they ask. Confirm the platform's terms and your ethics approval cover redistribution.

## Demo papers

Up to 3 pages plus checklist, single-blind, January only. A demo is judged as something a person could use, so the paper should say who uses it, on what data, and what they can find out. Practical preparation:

- a hosted or installable version that stays up through review and the conference;
- a mode that works with bundled data if a platform API is closed to reviewers;
- a short walk-through with screenshots;
- stated limits, including rate limits and cost.

## Code beside a full paper

The pages read on 2026-12-07 do not require code release or run an artifact evaluation. For a double-blind full paper, either hold code back or use an anonymised bundle where the form allows. Release at camera-ready with the scripts behind the figures, a licence and the filter log.

## Output

```text
[Type] dataset / demo / release
[DOI] <value or to mint>
[FAIR gaps] <list>
[Takedown route] <contact and process>
[Demo fallback] works offline yes / no
```

## Reverify each cycle

- Dataset requirements and demo limits.
