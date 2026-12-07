---
name: saner-supplementary
description: Use when deciding what accompanies a SANER paper as additional material and what must remain within the 10 pages. Does not evaluate artifacts.
---

# SANER supplementary

## The container

Research papers have 10 pages and 2 further pages that are for references only. The double-blind instructions mention an additional material field in EasyChair for a zip or tgz, and anonymised links for what is too large.

## What belongs outside

| Item | Reason to move it |
|---|---|
| Full grammar or transformation rule set | Long and reference-like |
| Per-system result tables | Summary and spread suffice inside |
| Large architecture diagrams or visualisations | Unreadable at column width |
| Labelling guide | Needed to audit, not to follow |
| Screencast of an interactive view | Cannot be printed |
| Survey instrument | Full wording matters to a few readers |

## What must not move

The definition of the analysis, the oracle construction, selection of systems, the main comparison, and anything a reviewer needs to believe a headline number. Nothing on the pages read obliges a reviewer to open the archive.

## Visualisation papers

Software visualisation loses most in print. Include one legible view with annotations that point to what a maintainer would notice, describe the interaction in text, and put the interactive version or a video in the material. A video hosted under a personal account unblinds you; include the file if size allows.

## Organising the archive

```text
material/
  00-READ-ME.txt     what to open for which claim
  rq1/               tables, per-system values
  rq2/               labelled sample and guide
  tool/              source and one-command demo
  media/             screenshots, video
```

The first file should fit on one screen and map claims to folders.

## Referencing it

Write "per-system precision is in rq1/precision.csv of the additional material". Avoid "see online".

## Size and format

The pages read give no size limit for the additional material field; check the form. Prefer plain text, CSV, PNG and PDF over formats needing special software.

## Failure cases

- The archive holds the raw clone of a studied private repository.
- A screenshot shows the window title with your lab's server name.
- The text promises a video that is not in the zip.
- The archive is a nested zip of zips that nobody opens.

## Final test

Unzip on another account or machine and follow the read-me for five minutes.

## Output

```text
[Moved out] <items>
[Kept in] oracle, selection, main comparison
[Archive] <size>, claim map present: yes
[Identity] checked
```

## Reverify each cycle

- Upload field and page allowance.
