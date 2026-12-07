# ICWSM skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ICWSM

ICWSM 2027 (Edinburgh) runs three rounds a year, with a revise-and-resubmit decision for full papers. References count against the page limit, a completed ethics and impact checklist is mandatory, and AI tool use is disclosed in Acknowledgements. On the read date the one open round is 15 January 2027, which also is the only round for posters, demos and datasets. A revise-and-resubmit from that round moves to ICWSM 2028.

Call: https://www.icwsm.org/2027/submit/

Stored length: Full papers are up to 11 pages at first submission (8 recommended), references included, and 12 after revise and resubmit or at camera-ready; the checklist and appendices are extra. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [icwsm-topic-selection](skills/icwsm-topic-selection/) | Use when deciding whether a study is in scope for ICWSM, especially work using large language models, and whether it should be a full paper, poster, demo, dataset or social science track submission. Does not write. |
| [icwsm-workflow](skills/icwsm-workflow/) | Use when timing an ICWSM project across the three rounds, planning a revise-and-resubmit, waiting out the rejection cooling period, or preparing a January 2027 submission. Plans work. Does not submit. |
| [icwsm-writing-style](skills/icwsm-writing-style/) | Use when writing an ICWSM paper for a mixed readership of computer and social scientists: research questions, construct definitions, careful causal language and respectful description of users. Does not format. |
| [icwsm-related-work](skills/icwsm-related-work/) | Use when positioning an ICWSM study across computational and social science literature, citing your own work anonymously, handling prior ICWSM reviews, preprints and duplicate submission. Does not search databases. |
| [icwsm-experiments](skills/icwsm-experiments/) | Use when designing the empirical core of an ICWSM study: sampling, annotation, classifier validation on the target data, causal designs, network and temporal analysis, and robustness. Does not run analyses. |
| [icwsm-reproducibility](skills/icwsm-reproducibility/) | Use when documenting an ICWSM study so others can check it despite platform restrictions: collection code, identifiers, model versions, seeds, codebooks and the mandatory checklist. Does not release data. |
| [icwsm-supplementary](skills/icwsm-supplementary/) | Use when deciding what goes into ICWSM appendices after the checklist, keeping essential evidence in the counted pages, and anonymising extra material. Does not write the appendix text. |
| [icwsm-artifact](skills/icwsm-artifact/) | Use when preparing an ICWSM dataset paper or demo, or a data and code release beside a full paper: DOI, FAIR documentation, access conditions and a working interface. Does not assess legality. |
| [icwsm-submission](skills/icwsm-submission/) | Use when checking an ICWSM PDF and PCS entry: page limit with references, checklist in place, AAAI two-column US Letter, anonymity by type, AI disclosure and history documents. Does not edit the paper. |
| [icwsm-review-process](skills/icwsm-review-process/) | Use when explaining how ICWSM reviews and decides: double-blind and single-blind types, accept, revise-and-resubmit and reject, the six-month rule and desk rejection. Does not predict decisions. |
| [icwsm-author-response](skills/icwsm-author-response/) | Use when writing the ICWSM response statement that accompanies a revise-and-resubmit, or the change summary for a previously rejected paper. Maps points to edits. Does not invent analyses. |
| [icwsm-camera-ready](skills/icwsm-camera-ready/) | Use when finalising an accepted ICWSM paper for the AAAI proceedings: 12-page limit, funding and competing-interest disclosure, AI statement, copyright transfer and public data links. Does not upload. |
| [icwsm-oral](skills/icwsm-oral/) | Use when preparing an ICWSM talk for social and computer scientists in one room: question about society, measure and its validity, one finding, limits and ethics. Does not assume time slots. |
| [icwsm-poster](skills/icwsm-poster/) | Use when designing an ICWSM poster or demo station: finding-first layout, readable measures, privacy-safe examples and an offline fallback. Does not assume board size. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icwsm/skills/* ~/.claude/skills/
cp -R packs/icwsm/skills/* ~/.agents/skills/
cp -R packs/icwsm/skills/* ~/.gemini/config/skills/
```
