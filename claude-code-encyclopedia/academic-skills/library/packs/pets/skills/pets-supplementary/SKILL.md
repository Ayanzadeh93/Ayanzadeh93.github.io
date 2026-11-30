---
name: pets-supplementary
description: Use when fitting a PoPETs paper into 12 main-body pages of the 2027 template, ordering the three mandatory sections, and deciding what appendices may hold. Does not alter layout.
---

# PETS supplementary

Use this when the draft is in the template.

Authors: https://petsymposium.org/authors-2027.php

## What counts

| Part | Submission | Revision and final |
|---|---|---|
| Main body | 12 | 13 |
| Ethics, open science, AI use | Free | Free |
| Acknowledgements | Free, and empty of identity at submission | Free, required |
| Bibliography | Free | Free |
| Clearly marked appendices | Free | Free |

Over 12: desk rejected, with no appeal. The template is mandatory and must not be modified in look: columns, spacing, fonts, headings, figures, or removal of the copyright block on page 1. The instructions name these tricks. "Authors should seek to meet page limits through the modification of content alone."

## Appendices

For supplementary information outside the stated contribution, or details of no interest to most. The paper is complete without them. Members are not required to read. An exception of habit: long proofs belong there, announced in the body.

A body that sends readers to the appendix for the attack setting or the threat model is not self-contained.

## The three sections

**Ethical considerations.** A justification, and whether the work went to an external panel such as an institutional board or the Tor Research Safety Board. Beneficence, minimal risk, consent, respect for privacy, limited deception. For attacks: harm of publication, disclosure, why now. For measurement of live networks: what could happen to the people in it. For data from people who did not agree: why at all.

**Open science.** Will code and data be released upon acceptance? If not, why. A reasonable explanation is not a ground for rejection. It is separate from the artifact review.

**AI use.** What tools, for which part, how checked. If none, the sentence that says so. Authors keep full responsibility.

## Cutting to twelve

1. Cryptographic preliminaries: cite, and keep only what notation needs.
2. A second protocol variant.
3. Ablations with the expected result.
4. The history of privacy from Warren and Brandeis.
5. Enumerations of regulations.
6. Second data set which agrees: one sentence.
7. Figures of architecture when the who-learns-what table says it.

Keep: page-1 statement, the table, adaptive attack, cost in the application, deployment, limits.

## The thirteenth page

Reserved for answering reviewers. Do not plan its content now. But leave the paper so that a page can be added: no dependencies on page breaks.

## SoK

The large table is the paper. Make it legible at 100% on one page with a legend, and the criteria defined so that two people would fill it alike. Full coding sheet in appendix.

## Output

```text
[PETS pages] main body <n>/12, template 2027 unmodified
[Mandatory] ethics (panel: <x>), open science (<release / reason>), AI (<tools / none>)
[Appendices] <list>, body complete without
[Kept] statement, table, adaptive, cost, deployment, limits
[Tricks] none · [Room for page 13] yes
```

## Reverify each cycle

- Template version, page counts, and mandatory sections.
