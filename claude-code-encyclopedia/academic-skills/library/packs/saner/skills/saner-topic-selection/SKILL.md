---
name: saner-topic-selection
description: Use when judging whether work fits SANER's analysis, evolution and reengineering scope, which SANER track suits it, and whether an AI paper passes the scope test. Does not write.
---

# SANER topic selection

SANER describes itself as a venue on recovering information from existing software and systems and using it for renewal and comprehension. The 34th edition runs 9 to 12 March 2027 at Virginia Commonwealth University in Richmond. Its research deadline was 25 September 2026, so new research work now aims at a later edition.

Call: https://conf.researchr.org/track/saner-2027/saner-2027-papers

## Information out of existing software

A SANER paper usually has this shape: something is hidden in code, history, binaries, configuration or documents; you extract it; someone uses it to understand or change the system. Draw your work as those three boxes. An empty first or third box is the warning.

| Work | Boxes |
|---|---|
| Recovering component boundaries from a monolith to plan a split | code and calls -> architecture view -> migration decision |
| A parser for an old dialect | legacy source -> facts -> any later analysis |
| A new neural code model | code -> embeddings -> ? name the maintenance use or stop |
| Visualising dependency churn | history -> picture -> which upgrade to attempt first |

## The AI and ML test

The research call says papers involving AI or ML must do at least one of these: concern a software system or subsystem as a whole, not only its AI component; consider evolution or maintenance artifacts; target a new context for an evolution or maintenance task; or study human, social and organisational aspects of evolving AI-intensive systems. They must also explain explicitly which evolution or maintenance problem they address. Papers that fail may be desk-rejected.

Run it as four yes or no questions, then write the required explanation as one paragraph in the introduction. If all four answers are no, send the paper to an AI venue.

## Themes for 2027

AI for software engineering, agentic AI in software engineering, and human-AI interaction and developer experience are named as strongly encouraged. Classical topics stay listed: fact extraction, parsing, reverse engineering, comprehension, architecture recovery, transformation, repository mining, visualisation, migration, repair, release engineering, quality analysis, technical debt, empirical studies and education.

## Tracks

| Material | Track |
|---|---|
| Completed research | Research |
| Agents that plan, act and use tools on software tasks | Agentic AI4SE |
| Early idea or vision | Early Research Achievements |
| Compact result, or a discussion piece | Short Papers and Posters |
| A working tool | Tool Demo |
| A reproduction or a null result | RENE |
| A design before data collection | Registered Reports with EMSE |
| An industrial study or talk | Industrial |

Agentic work can go to research or to its own track; choose the agentic track when the agent as a system (planning, memory, tools, cost, safety) is the contribution rather than the maintenance finding.

The agentic track has the research length, 10 pages and 2 of references, is double-anonymous, and judges relevance, novelty, significance, soundness, evaluation quality, verifiability and presentation. RENE takes new reproductions or negative results at that same length, and a 5 page format, references included, for appendices to conference submissions or the authors' previous work.

## Compared with neighbours

A judgment, not a rule: ICSME overlaps heavily and leans to maintenance practice and process; SCAM is narrower on source code analysis and manipulation; ICPC on comprehension; MSR on the mining itself. Pick by which committee has the readers who can fault your method, because their comments will be worth most.

## Output

```text
[SANER fit] research / <track> / other venue
[Three boxes] <source> -> <information> -> <use>
[AI test] criteria met <a/b/c/d/none>; explanation drafted: yes / no
[Edition targeted] 2027 closed for research; next: <year, dates unknown>
```

## Reverify each cycle

- Themes, AI scope test, track list.
