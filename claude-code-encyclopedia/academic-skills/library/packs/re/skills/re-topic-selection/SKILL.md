---
name: re-topic-selection
description: Use when deciding whether work belongs at the IEEE RE conference, in which RE'27 track and research category, or elsewhere. Tests for a requirements claim. Does not draft the paper.
---

# RE topic selection

RE'27 is the 35th IEEE International Requirements Engineering Conference, at Politecnico di Milano, 23 to 27 August 2027. Its subject is how people find out, write down, negotiate, check and keep up to date what a system should do and why.

Call: https://conf.researchr.org/track/RE-2027/RE-2027-papers

## Where the requirement is

Ask which requirements activity your result changes: elicitation, analysis, prioritisation, documentation, validation, evolution, maintenance or management, the activities the call names. Then name the person doing it: a business analyst, a product owner, a safety assessor, a regulator, an end user in a workshop.

| Your result | Requirements claim present? |
|---|---|
| A classifier that sorts app reviews into bug and feature | Yes, if someone uses the output to decide what to build |
| A code generator that takes a prompt | Only if you study the prompt as a specification: what was missing, ambiguous, or assumed |
| A formal verification method | Yes, if getting the property right is part of the work; no, if properties are given |
| A study of how teams hand over between design and development | Yes, if what is lost or negotiated is a requirement |
| A UI usability experiment | Weak unless findings change what gets specified or how |

## The 2027 theme

The call particularly encourages work on the human element: skills of RE professionals, collaboration between people and AI systems, values and ethics in requirements, changing roles and team structures, human-centred design. It is an encouragement, not a restriction; traditional topics remain in scope. Do not bolt a theme paragraph onto unrelated work. A reviewer reads that as padding.

## Solution or evaluation

The research track has two categories with separate criteria.

| | Solution-focused | Evaluation-focused |
|---|---|---|
| Core | A new or significantly improved approach, theory, tool, language or infrastructure | An empirical assessment of a phenomenon, theory or real artefact |
| Evidence | A preliminary evaluation is expected; a thorough one is not required | Study design, analysis and threats carry the paper |
| Typical failure | A tool with no sign that anyone benefits | A survey with questions that could not surprise |

Replication studies are welcome under the evaluation category. Choose by what you would defend: if a reviewer attacked the method and you would answer "but look at the idea", you are solution-focused.

## Other RE'27 tracks

| You have | Track |
|---|---|
| Early results, or a research plan with a proof of concept | RE@Next!, Research Preview |
| A bold idea to argue about | RE@Next!, Vision |
| A practitioner experience or state of practice | Industry Innovation, full paper |
| An industrial challenge or an opportunity with a roadmap | Industry Innovation, short paper |
| A tool to try, or work in progress to discuss | Posters and Tool Demos |
| Industrial requirements data to share | RE Open Dataset Track |
| A recent journal article | Journal-First |

## Elsewhere

These are judgments about fit. REFSQ suits shorter practice-grounded work on requirements quality. MODELS suits contributions where the modelling language or transformation is the substance. ICSE and CHI suit work whose requirements angle is one chapter of a broader software or interaction story. The Requirements Engineering journal suits long qualitative studies that cannot be told in ten pages.

## Output

```text
[RE fit] research-solution / research-evaluation / other track / other venue
[Activity] <which RE activity> by <which role>
[Claim] <one sentence>
[Theme link] real: <how> / none, do not force
```

## Reverify each cycle

- Theme, categories, track list.
