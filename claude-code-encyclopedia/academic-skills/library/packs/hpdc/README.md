# HPDC skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about HPDC

HPDC has no rebuttal, so everything that answers a reviewer has to be in the first upload. The title carries the paper type and cannot change it later, a fit check may read only the first two pages, and from 2027 the introduction has to argue why the work matters to parallel and distributed computing.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

Stored length: 11 pages excluding references, with one more page in the camera-ready. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [hpdc-topic-selection](skills/hpdc-topic-selection/) | Use when deciding whether work fits HPDC and which of its two paper types it is. Tests the parallel and distributed link that HPDC screens on. Does not format the PDF. |
| [hpdc-workflow](skills/hpdc-workflow/) | Use when planning the work up to an HPDC submission and beyond it. Schedules backward from a firm deadline with no rebuttal after it. Does not write sections. |
| [hpdc-writing-style](skills/hpdc-writing-style/) | Use when drafting or revising HPDC prose, above all the first two pages that may be read alone. Builds the six-part introduction and the relevance item. Does not run the format checks. |
| [hpdc-related-work](skills/hpdc-related-work/) | Use when writing HPDC prior-work comparison and handling your own earlier papers under dual-anonymous review. Covers arXiv, workshop versions, and tools everyone knows. Does not plan experiments. |
| [hpdc-experiments](skills/hpdc-experiments/) | Use when choosing and describing HPDC experiments so they hold without a rebuttal. Follows the setup items the call lists and adds what each claim needs. Does not log raw runs. |
| [hpdc-reproducibility](skills/hpdc-reproducibility/) | Use when keeping the record behind HPDC numbers on shared clusters. Defines a run card per job and a check that the paper and logs agree. Does not prepare the public artifact. |
| [hpdc-supplementary](skills/hpdc-supplementary/) | Use when deciding what stays in the 11 HPDC pages and what may go into the two-page artifact description. Covers the first-two-pages rule. Does not build the artifact. |
| [hpdc-artifact](skills/hpdc-artifact/) | Use when preparing the optional HPDC artifact description or the release after acceptance. Keeps it anonymous in review and runnable on a small machine. Does not change the paper's claims. |
| [hpdc-submission](skills/hpdc-submission/) | Use when auditing an HPDC PDF and HotCRP form before the firm deadline. Checks length, the two-page opening, the paper-type line, paper ID, and anonymity. Does not edit prose. |
| [hpdc-review-process](skills/hpdc-review-process/) | Use when HPDC reviews or a decision arrive. Explains screening and the absence of rebuttal, and turns reviews into a decision about the next venue. Does not draft messages to reviewers. |
| [hpdc-author-response](skills/hpdc-author-response/) | Use when someone asks for an HPDC rebuttal. States that the venue has none, moves the answers into the paper before submission, or turns reviews into a resubmission. Does not contact reviewers. |
| [hpdc-camera-ready](skills/hpdc-camera-ready/) | Use after HPDC acceptance. Spends the extra page on feedback, restores names and systems, and prepares the ACM publishing steps. Does not add new claims. |
| [hpdc-oral](skills/hpdc-oral/) | Use when turning an accepted HPDC paper into a talk at FCRC. Builds it around one job on one machine and plans for a mixed audience. Does not design a poster. |
| [hpdc-poster](skills/hpdc-poster/) | Use when an HPDC poster is possible. Checks whether a poster call exists, since the 2027 pages list only papers, then lays one out for systems readers. Does not prepare the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/hpdc/skills/* ~/.claude/skills/
cp -R packs/hpdc/skills/* ~/.agents/skills/
cp -R packs/hpdc/skills/* ~/.gemini/config/skills/
```
