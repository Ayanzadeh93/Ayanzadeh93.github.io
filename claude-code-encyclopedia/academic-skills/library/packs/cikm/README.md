# CIKM skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about CIKM

Every submission nominates one of its authors as a reviewer or is desk-rejected. A GenAI Usage Disclosure section is required before the references and does not count. References are capped at two pages. A preprint under your names must be disclosed, with a title and abstract sufficiently distinct from the submission.

Call: https://cikm2026.diag.uniroma1.it/full-research-papers/

Stored length: 10 pages including figures, tables, and appendices, plus up to 2 pages only for references. Read on 2026-11-29 from the 2026 call.

| Skill | What it does |
|---|---|
| [cikm-topic-selection](skills/cikm-topic-selection/) | Use when deciding whether work fits CIKM and which track: full, short, applied, resource, or demo. Tests how it joins information retrieval, data, and knowledge. Does not prepare the PDF. |
| [cikm-workflow](skills/cikm-workflow/) | Use when planning a CIKM submission through abstract, reviewer nomination, a review calendar with no rebuttal, and an early author registration. Does not create content. |
| [cikm-writing-style](skills/cikm-writing-style/) | Use when writing CIKM prose for readers from three communities, including the required GenAI Usage Disclosure section. Does not count pages. |
| [cikm-related-work](skills/cikm-related-work/) | Use when writing CIKM related work across retrieval, databases, and knowledge with only two pages of references. Selects citations and handles the preprint rule. Does not run baselines. |
| [cikm-experiments](skills/cikm-experiments/) | Use when designing CIKM evidence that spans retrieval quality, system cost, and knowledge correctness. Covers RAG, agents, model judges, and crowd labels. Does not log them. |
| [cikm-reproducibility](skills/cikm-reproducibility/) | Use when recording CIKM pipelines that mix corpora, indexes, knowledge bases, prompts, and labels. Tracks lineage and GenAI use for the required disclosure. Does not publish anything. |
| [cikm-supplementary](skills/cikm-supplementary/) | Use when a CIKM paper passes ten pages or its references pass two. Explains what is inside the limit and how the disclosure section sits outside it. Does not rewrite experiments. |
| [cikm-artifact](skills/cikm-artifact/) | Use when sharing CIKM code, corpora, indexes, or knowledge with reviewers or after acceptance. The full paper call encourages sharing and describes no badges. Does not certify results. |
| [cikm-submission](skills/cikm-submission/) | Use when auditing a CIKM full paper and EasyChair entry. Checks ten pages, two of references, the disclosure section, anonymity, preprint statement, and the reviewer nomination. Does not edit text. |
| [cikm-review-process](skills/cikm-review-process/) | Use when CIKM reviews or a decision arrive. Reads them by community, and by the published sequence of review, discussion, and meta-review with no rebuttal. Does not draft letters. |
| [cikm-author-response](skills/cikm-author-response/) | Use when someone expects a CIKM rebuttal. The 2026 schedule has none, so this answers objections inside the paper beforehand and structures the revision afterwards. Does not address reviewers. |
| [cikm-camera-ready](skills/cikm-camera-ready/) | Use after CIKM acceptance. Coordinates the short August window: registration, final title, unblinding, disclosure, fee, and presentation in person or by proxy. Does not add content. |
| [cikm-oral](skills/cikm-oral/) | Use when preparing a CIKM talk. Uses the published 2026 times of 15, 10, and 7 minutes including questions and speaks to three communities. Does not design the poster. |
| [cikm-poster](skills/cikm-poster/) | Use when preparing a CIKM poster. Applies the published 2026 rules on A0 portrait, session hours, and a designated presenter, with a layout for three audiences. Does not write the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/cikm/skills/* ~/.claude/skills/
cp -R packs/cikm/skills/* ~/.agents/skills/
cp -R packs/cikm/skills/* ~/.gemini/config/skills/
```
