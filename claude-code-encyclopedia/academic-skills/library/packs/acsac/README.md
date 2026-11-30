# ACSAC skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ACSAC

Applied security is the criterion, and reproduction studies have their own title prefix and equal standing. All use of language models must be disclosed in an LLM Usage Statement, with a sentence the call prescribes for editorial use. Intent to submit artifacts is declared at submission and seen by reviewers. A minor revision gives a month and a shepherd.

Call: https://www.acsac.org/2026/submissions/papers/

Stored length: 11 double-column pages excluding references and appendices, which together take at most 5, for 16 in total. Read on 2026-11-29 from the 2026 call.

| Skill | What it does |
|---|---|
| [acsac-topic-selection](skills/acsac-topic-selection/) | Use when deciding whether work is applied enough for ACSAC, as regular, R+R, case study, or other contribution. Tests who would use the result. Does not prepare files. |
| [acsac-workflow](skills/acsac-workflow/) | Use when planning an ACSAC paper from a firm late-May deadline to December, with early reject, response, minor revision, and artifacts in parallel. Does not write. |
| [acsac-writing-style](skills/acsac-writing-style/) | Use when writing ACSAC prose that shows usefulness, and when preparing the mandatory LLM Usage Statement and Ethical Considerations. Does not set the template. |
| [acsac-related-work](skills/acsac-related-work/) | Use when comparing ACSAC work with research, products, and practice, including R+R originals. Judges by deployability as well as effect. Does not evaluate. |
| [acsac-experiments](skills/acsac-experiments/) | Use when designing ACSAC evaluation for tools, attacks, measurements, or reproductions in realistic settings. Counts operator cost and false alarms. Does not package artifacts. |
| [acsac-reproducibility](skills/acsac-reproducibility/) | Use when keeping ACSAC experiments repeatable and compatible with the year's artifact metadata. Suits originals and reproductions. Does not write the README. |
| [acsac-supplementary](skills/acsac-supplementary/) | Use when fitting an ACSAC paper into 11 pages with 5 for references and appendices and 16 in total, plus the uncounted LLM statement. Does not write content. |
| [acsac-artifact](skills/acsac-artifact/) | Use when preparing ACSAC artifacts: the optional anonymous link in review, the declared intent, and the evaluation with Available, Functional, and Reproduced badges. Does not alter the paper. |
| [acsac-submission](skills/acsac-submission/) | Use when auditing an ACSAC PDF and form. Checks IEEEtran conference compsoc on US letter, 11 plus 5 pages, the LLM statement, R+R prefix, anonymity, and exact conflicts. Does not edit prose. |
| [acsac-review-process](skills/acsac-review-process/) | Use when ACSAC early rejection, reviews, or one of three outcomes arrives. Reads reviews by usefulness and plans a month of minor revision. Does not draft the response. |
| [acsac-author-response](skills/acsac-author-response/) | Use when writing the ACSAC author response or the note that accompanies a minor revision. Leads with evidence of use and corrections of compliance. Does not add unrequested results. |
| [acsac-camera-ready](skills/acsac-camera-ready/) | Use after ACSAC acceptance or an approved minor revision. Restores identities, keeps the LLM statement, adds badges, and prepares in-person presentation. Does not extend results. |
| [acsac-oral](skills/acsac-oral/) | Use when preparing an ACSAC talk for researchers and practitioners together. Built as a shift at the desk that the paper improves. Does not handle case studies. |
| [acsac-poster](skills/acsac-poster/) | Use when submitting an ACSAC poster or work in progress. Applies the published two-page rule, 40 by 30 inch maximum, 75-minute session, and names shown. Does not replace a paper. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/acsac/skills/* ~/.claude/skills/
cp -R packs/acsac/skills/* ~/.agents/skills/
cp -R packs/acsac/skills/* ~/.gemini/config/skills/
```
