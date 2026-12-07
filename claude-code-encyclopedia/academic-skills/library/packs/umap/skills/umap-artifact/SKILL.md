---
name: umap-artifact
description: Use when preparing a UMAP demo, or releasing the adaptive system, user model code or dataset that accompanies a paper. Covers demo requirements and a safe public release. Does not claim artifact badges.
---

# UMAP artifact

## No artifact review described

The pages read on 2026-12-07 do not announce artifact evaluation or badges for UMAP 2027. Release is optional for research papers; the call's concern is that what you share during review is anonymous.

## The demo track as the artifact's stage

| Requirement | Detail |
|---|---|
| Length | up to 4 pages, references and everything else included |
| Extra page | technical requirements on site, not published |
| Evidence | optional screencast up to 5 minutes, or external material |
| System | implemented and tested, with innovative ideas relevant to the conference |
| Description | which aspects are shown and how, on site and online |
| Review | single-masked, names included, at least two reviewers |
| Deadline | 22 March 2027; notification 22 April; camera-ready 28 April |

The call recommends that authors of accepted full and short papers also submit a demo of their system. Accepted demos are in the main proceedings and, at four pages or fewer, fall in the article types exempt from the ACM processing charge.

## Designing a demo of adaptation

Adaptation is invisible in a two-minute visit unless you plan for it.

- Provide two or three preset personas that produce visibly different behaviour.
- Show the user model beside the interface, updating live.
- Let the visitor correct the model and watch the system respond.
- Reset to a clean profile between visitors and delete what they entered.
- Never ask a visitor for real health, financial or identifying details.

## Releasing code

```text
LICENSE
README          install, quick run, expected output
core/           user model and adaptation rules, no study data
ui/             interface, configurable
examples/       synthetic profiles, labelled synthetic
eval/           scripts behind the paper's tables
```

Pin versions and note any paid service required.

## Releasing user data

Ask in this order:

1. Did consent cover public release? If not, stop.
2. Can a person be re-identified from sequences, timestamps or rare items? Removing names is not enough for behavioural traces.
3. Are sensitive attributes present or inferable?
4. What licence and what prohibited uses will you state?
5. Who answers a withdrawal request?

ACM's policy on research involving human participants applies to the publication; a violation can lead to retraction.

## A model of people is also an artifact

A trained user model or fine-tuned personalised model can memorise individuals. Decide whether to release weights, and say what testing you did for leakage.

## Output

```text
[Demo] pages <n>/4, requirements page yes / no, video <link or none>
[Live adaptation visible] how
[Release] code / data / weights: yes, no, why
[Consent covers release] yes / no
```

## Reverify each cycle

- Demo limits, dates and APC treatment.
