# SIGCSE skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about SIGCSE

Three paper tracks with separate criteria and reviewers, and no transfer between them. Six pages plus one for references only. Author blocks are kept as placeholders, so the anonymous option of the LaTeX class is not to be used. No rebuttal. Author names and order are frozen at submission. Hallucinated references are a ground for desk rejection.

Call: https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1

Stored length: 6 pages of body with everything inside, plus 1 page that may hold only references. Posters have 2 pages in all. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [sigcse-topic-selection](skills/sigcse-topic-selection/) | Use when choosing among the SIGCSE Technical Symposium tracks, computing education research, experience reports and tools, position and curricula initiative, or poster, for teaching work. Does not draft. |
| [sigcse-workflow](skills/sigcse-workflow/) | Use when planning SIGCSE Technical Symposium work over a school year: ethics, data, abstract and paper deadlines, frozen author list, summer review, talk in February. Does not write. |
| [sigcse-writing-style](skills/sigcse-writing-style/) | Use when writing SIGCSE prose for teachers and researchers: context first, claims sized to evidence, reflection that can be acted on, accessible figures. By track. Does not analyze data. |
| [sigcse-related-work](skills/sigcse-related-work/) | Use when building SIGCSE related work that situates, interprets, and checks every reference, since fabricated ones lead to desk rejection. Covers theory use by track. Does not write the discussion. |
| [sigcse-experiments](skills/sigcse-experiments/) | Use when designing or auditing evidence for a SIGCSE paper: comparisons in real courses, qualitative rigour, formative data for tools, and argument for positions. Does not judge the track. |
| [sigcse-reproducibility](skills/sigcse-reproducibility/) | Use when keeping instruments, consent, class data, coding, and analyses of a SIGCSE study traceable and private, so that methods can be replicated and questions answered. Does not publish data. |
| [sigcse-supplementary](skills/sigcse-supplementary/) | Use when fitting a SIGCSE paper into six pages with author blocks, acknowledgement space, and a seventh page only for references. Decides where materials go. Does not shorten prose by itself. |
| [sigcse-artifact](skills/sigcse-artifact/) | Use when packaging a SIGCSE tool, assignment, instrument, or curriculum so that a teacher elsewhere can adopt it, with anonymous sharing in review and a lasting archive after. Does not claim badges. |
| [sigcse-submission](skills/sigcse-submission/) | Use when auditing a SIGCSE paper or poster for EasyChair: six plus one pages, placeholder author blocks without the anonymous option, abstract, frozen names, anonymity, references. Does not edit. |
| [sigcse-review-process](skills/sigcse-review-process/) | Use when reading SIGCSE reviews and meta-review after a decision without rebuttal, or preparing for how reviewers will score by track boxes. Plans the next submission. Does not appeal. |
| [sigcse-author-response](skills/sigcse-author-response/) | Use when SIGCSE authors want to answer reviews, where no rebuttal exists: pre-answers in the paper, notes to chairs, and changes after acceptance. Does not write appeals. |
| [sigcse-camera-ready](skills/sigcse-camera-ready/) | Use after SIGCSE acceptance for the six plus one page final: restored names in frozen order, acknowledgements, accessibility, ORCID, fees, video permission, modality. Does not add studies. |
| [sigcse-oral](skills/sigcse-oral/) | Use when preparing the SIGCSE Technical Symposium talk: a 20-minute block with at most 18 minutes of speech, captions, microphone, own laptop, online or in Sacramento. Does not write the paper. |
| [sigcse-poster](skills/sigcse-poster/) | Use when preparing a SIGCSE Technical Symposium poster: two-page abstract with its own rules, 36 by 48 inch print on a 4 by 8 foot board, two-hour session in person. Does not apply to papers. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sigcse/skills/* ~/.claude/skills/
cp -R packs/sigcse/skills/* ~/.agents/skills/
cp -R packs/sigcse/skills/* ~/.gemini/config/skills/
```
