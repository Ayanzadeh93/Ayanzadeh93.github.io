# IMC skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about IMC

Two cycles, a one-shot revision with at most three requested changes, and about twelve months of waiting after a rejection. Three appendix sections (Ethics, Open Science, Generative AI) are mandatory, the bibliography file is uploaded, and a replicability track begins with a one-page expression of interest. Known measurement platforms may be named even if that reveals the authors.

Call: https://conferences.sigcomm.org/imc/2027/cfp/

Stored length: 13 pages of technical content for full papers and 6 for short ones, references and appendices unlimited. Anything over 6 is reviewed as a full paper. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [imc-topic-selection](skills/imc-topic-selection/) | Use when deciding whether a measurement study is an IMC full paper, short paper, or replicability study, and which cycle it can make. Tests vantage point, question, and lifetime of the result. Does not draft. |
| [imc-workflow](skills/imc-workflow/) | Use when planning an IMC paper around measurement windows, IRB and disclosure lead times, two cycles, rebuttal, one-shot revision, and shepherding. Does not write. |
| [imc-writing-style](skills/imc-writing-style/) | Use when writing IMC prose: limits of the vantage before claims, numbers with denominators and dates, inference separated from observation, and careful language about networks and people. Does not analyze. |
| [imc-related-work](skills/imc-related-work/) | Use when relating an IMC paper to earlier measurements by vantage, time, and rule, handling extended and previously rejected versions, and producing a verifiable reference file. Does not measure. |
| [imc-experiments](skills/imc-experiments/) | Use when designing or auditing IMC measurements: vantage, sampling, load on others, validation, sensitivity, time, causality, and inference error. Does not handle human-subject approval itself. |
| [imc-reproducibility](skills/imc-reproducibility/) | Use when keeping measurement data, queries, vantage records, and gaps so that an IMC result can be recomputed from raw data and promised artifacts can be delivered. Does not publish. |
| [imc-supplementary](skills/imc-supplementary/) | Use when fitting an IMC paper to 13 or 6 pages and building the three mandatory appendix sections without using appendices as extra space. Does not invent statements. |
| [imc-artifact](skills/imc-artifact/) | Use when preparing data, code, and platform access promised in an IMC Open Science section, through shepherd verification and the community contribution award. Balances sharing with harm. Does not collect. |
| [imc-submission](skills/imc-submission/) | Use when auditing an IMC PDF and HotCRP entry: counted pages, type size, three mandatory appendices, double-blind with platform exception, reference file, conflicts, eligibility. Does not edit. |
| [imc-review-process](skills/imc-review-process/) | Use when interpreting IMC early rejection, reviews, accept, one-shot revision with at most three requests, or rejection with a year of waiting. Does not write responses. |
| [imc-author-response](skills/imc-author-response/) | Use when writing the short IMC rebuttal, the cover of a one-shot revision, or the list of changes since an earlier rejection. Answers with recomputed numbers and limits. Does not add studies. |
| [imc-camera-ready](skills/imc-camera-ready/) | Use after IMC acceptance through shepherding: artifacts delivered, anonymity lifted, sections kept, final numbers frozen, ACM open access and publisher checks. Does not re-measure. |
| [imc-oral](skills/imc-oral/) | Use when preparing an IMC talk: what people believed, how we looked, what we cannot see, the finding, and what to do. Includes questions about vantage and ethics. Does not assume a slot length. |
| [imc-poster](skills/imc-poster/) | Use when presenting IMC work as a poster, including replicability papers offered one, or early measurements seeking vantage points and ground truth. Does not invent rules of size. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/imc/skills/* ~/.claude/skills/
cp -R packs/imc/skills/* ~/.agents/skills/
cp -R packs/imc/skills/* ~/.gemini/config/skills/
```
