# SC skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about SC

SC27 asks every paper for an Artifact Description appendix, or a reason why none can be given, built from a form in the submission system after the paper itself is in. The paper is reviewed double-anonymously while the appendices are potentially double-open. Authors answer reviews in a rebuttal, and an accepted paper enters the proceedings only if it is presented in person. Gordon Bell Prize submissions go through their own portal and cannot run in parallel as a regular paper.

Call: https://sc27.supercomputing.org/program/papers/

Stored length: Papers are up to 10 two-column US letter pages in ACM sigconf format, excluding the bibliography; the AD and AE appendices do not count. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [sc-topic-selection](skills/sc-topic-selection/) | Use when deciding whether a result belongs in the SC27 technical papers, which of the ten areas fits it, or whether it should be a poster, a workshop paper or a Gordon Bell entry. Does not write. |
| [sc-workflow](skills/sc-workflow/) | Use when planning an SC27 paper backwards from the 25 March abstract and 1 April paper deadlines, through the AD appendix, rebuttal, badges and final paper. Does not draft text. |
| [sc-writing-style](skills/sc-writing-style/) | Use when drafting or tightening SC paper prose: performance claims with units and baselines, system descriptions that stay anonymous, ten dense pages, and the AI disclosure. Does not format or submit. |
| [sc-related-work](skills/sc-related-work/) | Use when positioning an SC contribution against prior HPC systems, algorithms and tools, with comparisons that name machine, scale and version, and anonymous self-citation. Does not search for you. |
| [sc-experiments](skills/sc-experiments/) | Use when designing the evaluation for an SC paper: strong and weak scaling, tuned baselines, repetitions on a shared machine, time-to-solution, and a roofline or breakdown that explains the numbers. Does not run jobs. |
| [sc-reproducibility](skills/sc-reproducibility/) | Use when capturing the environment, job scripts, inputs and run logs behind an SC paper so the AD appendix can be answered truthfully weeks after submission. Does not fill the form. |
| [sc-supplementary](skills/sc-supplementary/) | Use when deciding what may sit outside the ten SC pages: AD and AE appendices, final-version supplemental material, and anything linked, while keeping review anonymity. Does not host files. |
| [sc-artifact](skills/sc-artifact/) | Use when preparing SC artifacts and applying for badges after acceptance: DOI before the freeze, the eight-hour review budget, Chameleon, and what each badge asks. Does not promise a badge. |
| [sc-submission](skills/sc-submission/) | Use when auditing the SC27 paper PDF and online form before 1 April 2027: ten pages, ACM sigconf, anonymity, areas, conflicts, AI disclosure and the later AD form. Does not upload. |
| [sc-review-process](skills/sc-review-process/) | Use when rehearsing SC peer review or reading SC reviews: three to four reviewers, double-anonymous paper, appendix review, rebuttal, shepherding and conflict rules. Does not write the rebuttal. |
| [sc-author-response](skills/sc-author-response/) | Use when writing the SC rebuttal in the 31 May to 3 June 2027 window: anonymous, evidence first, with new measurements only where they are complete. Does not edit the paper. |
| [sc-camera-ready](skills/sc-camera-ready/) | Use after an SC acceptance to produce the final paper by 30 August 2027: de-anonymise, apply shepherd changes, align the AD with the artifact DOI and confirm in-person presentation. Does not decide badges. |
| [sc-oral](skills/sc-oral/) | Use when building and rehearsing an SC paper talk for the Denver sessions: one bottleneck, one mechanism, scaling evidence and honest limits in a large theater room. Does not set slot length. |
| [sc-poster](skills/sc-poster/) | Use when preparing an SC27 Research Poster: the 800-word summary, board size, reception duties, blitz video and what cannot earn awards or badges. Does not replace a paper. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sc/skills/* ~/.claude/skills/
cp -R packs/sc/skills/* ~/.agents/skills/
cp -R packs/sc/skills/* ~/.gemini/config/skills/
```
