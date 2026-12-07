---
name: msr-artifact
description: Use when preparing a dataset or tool for MSR, especially a Data and Tool Showcase submission with availability, documentation, source code and DOI duties. Does not assume badges.
---

# MSR artifact

## Showcase duties

Showcase page: https://2027.msrconf.org/track/msr-2027-data-and-tool-showcase-track

- Dataset or tool available when the paper is submitted for review.
- Setup instructions for the environment, for example a requirements file.
- Usage instructions: importing or accessing data, or running the tool on an example.
- By publication at the latest: archived on a persistent non-commercial repository that issues a DOI, such as OSF, Zenodo, Figshare or Archive.org, with the DOI citation in the camera-ready.
- Software used to build a dataset comes with source, an open source licence, instructions to recreate the data, and a citable release with a DOI; if that is impossible or does not apply, explain briefly.
- Data should follow FAIR: findable, accessible, interoperable, reusable.

Reviewers weigh value and reusability, presentation, relation to related work and relevance to mining, and availability.

## What a tool paper contains

Background, motivation, novelty, architecture, detailed design, preliminary evaluation, link, how to use it in practice, installation and example data a reviewer can run, past use with references, reuse ideas, limitations.

## Dataset card to write first

| Field | Content |
|---|---|
| Unit | What one row is |
| Coverage | Source, window, selection rule |
| Collection | Tool, version, dates, failures |
| Schema | Tables, keys, types, nulls |
| Known gaps | Deleted items, rate limits, language bias |
| Personal data | What is present, how reduced |
| Licence | Yours, and the terms of the source |
| Update plan | Frozen or versioned |

## Reviewer's first ten minutes

Assume they download, open the readme, run the example. Make that work with a small sample under a few hundred megabytes, one command to load, three example queries with expected output.

```bash
sqlite3 sample.db '.tables' && sqlite3 sample.db 'select count(*) from repos;'
```

Replace the names with yours; the point is that the readme contains commands that actually run.

## Technical track artifacts

The open science policy applies. The pages read on 2026-12-07 describe no artifact evaluation committee or badges for MSR 2027, so claim none.

## Redistribution

Mined content carries its own licences and platform terms. Releasing identifiers and metadata is often possible where releasing file contents is not. Ask your institution; this skill cannot give that answer.

## Awards

The showcase track gives a distinguished paper award. The technical page mentions a FOSS Impact Award that authors of accepted papers with outstanding contributions to free and open source software can nominate themselves for.

## Output

```text
[Available now] <link> / blocked by <reason>
[Example runs] yes / no
[DOI] reserved / minted / pending
[Build code] released / explained
[Dataset card] fields missing: <list>
```

## Reverify each cycle

- Showcase availability and archiving requirements.
