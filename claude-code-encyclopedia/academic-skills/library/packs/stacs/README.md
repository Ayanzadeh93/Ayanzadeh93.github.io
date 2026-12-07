# STACS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about STACS

STACS runs two tracks, A for algorithms, data structures and complexity and B for automata, logic, semantics and programming theory. The title page carries only title and abstract, the first section starts on page two, and any appendix starts on a new page after the bibliography. Review is lightweight double-blind, with author names visible to the track's PC but not to external sub-reviewers, and there is a rebuttal. Use of AI tools in doing the research must be disclosed and discussed in every submitted paper. The 2027 submission deadline (11 October 2026) has passed, so for a later edition these are last cycle's rules.

Call: https://events.gwdg.de/event/1460/page/476-submissions

Stored length: Submissions are at most 15 pages in LIPIcs style, not counting the title page, the references or an optional appendix. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [stacs-topic-selection](skills/stacs-topic-selection/) | Use when judging whether a theory result fits STACS, which of Track A or B should get it, or whether SODA, ICALP, MFCS, LICS or a journal is the better home. Gives fit tests and track rules. Does not draft the paper. |
| [stacs-workflow](skills/stacs-workflow/) | Use when planning a STACS submission from open question to final version, including proof freezing, arXiv timing, the rebuttal window and what to do after the decision. Gives dates and an order of work. Does not write proofs. |
| [stacs-writing-style](skills/stacs-writing-style/) | Use when writing or revising STACS prose: the title page abstract, an introduction accessible to non-specialists, theorem statements, technical overview and the 15-page body. Gives structure and rewrites. Does not check formatting or novelty. |
| [stacs-related-work](skills/stacs-related-work/) | Use when positioning a STACS result against prior bounds, concurrent arXiv work and your own earlier papers under lightweight double-blind review. Gives comparison tables and citation wording. Does not run the literature search for you. |
| [stacs-experiments](skills/stacs-experiments/) | Use when a STACS theory paper includes experiments, computer-assisted case checks, SAT or LP certificates or worked computations and you need to decide what they support. Gives reporting rules. Does not replace proofs with measurements. |
| [stacs-reproducibility](skills/stacs-reproducibility/) | Use when making a STACS paper's proofs checkable by others: complete full version, dependency of lemmas, parameter settings, computational certificates and AI-use records. Gives audit steps. Does not certify correctness. |
| [stacs-supplementary](skills/stacs-supplementary/) | Use when deciding what goes in a STACS appendix versus the 15-page body, how to include an anonymized full version, and how to attach data or code. Gives placement rules. Does not shorten proofs for you. |
| [stacs-artifact](skills/stacs-artifact/) | Use when a STACS result comes with code, proof certificates or a formalisation and you want to release it during anonymous review and after acceptance. Gives packaging advice. Does not claim a STACS artifact evaluation exists. |
| [stacs-submission](skills/stacs-submission/) | Use when auditing the final STACS PDF and EasyChair entry: 15-page body in LIPIcs, bare title page, appendix placement, lightweight double-blind, conflicts and AI disclosure. Runs checks and lists fixes. Does not edit your proofs. |
| [stacs-review-process](skills/stacs-review-process/) | Use when you want to know how STACS judges papers, who sees author names, what the rebuttal does, how to read reviews and what outcomes lead to. Explains from the call. Does not predict a decision. |
| [stacs-author-response](skills/stacs-author-response/) | Use when writing a STACS rebuttal in EasyChair after receiving reviews: triage, correcting misreadings, handling a claimed proof gap and staying anonymous. Gives a structure and examples. Does not invent results. |
| [stacs-camera-ready](skills/stacs-camera-ready/) | Use when preparing an accepted STACS paper for LIPIcs: non-anonymous version, reviewer changes, metadata, license, full-version link and AI disclosure. Gives a production checklist. Does not set the final page limit, which the organisers announce. |
| [stacs-oral](skills/stacs-oral/) | Use when preparing a STACS conference talk: choosing one theorem and one idea, structuring slides for a mixed Track A and B audience and rehearsing. Gives a talk plan. Does not state the slot length, which comes from the programme. |
| [stacs-poster](skills/stacs-poster/) | Use when asked to make a poster about a STACS paper, whether for the conference, a department day or a related workshop. Gives a theory-poster layout. Does not assume STACS runs a poster session. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/stacs/skills/* ~/.claude/skills/
cp -R packs/stacs/skills/* ~/.agents/skills/
cp -R packs/stacs/skills/* ~/.gemini/config/skills/
```
