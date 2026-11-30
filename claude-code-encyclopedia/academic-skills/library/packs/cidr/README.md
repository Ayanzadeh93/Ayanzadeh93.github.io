# CIDR skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about CIDR

Each person may be author of at most one submission of any kind. Review is single-blind, so names are required. Six pages include references and appendix, but the final version has no page limit. The committee may choose which co-author presents, usually a senior one, and attendance is capped and mandatory.

Call: https://www.cidrdb.org/cidr2027/cfp.html

Stored length: 6 pages including all references and appendix, with no page limit for the final version. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [cidr-topic-selection](skills/cidr-topic-selection/) | Use when deciding whether a data systems idea belongs at CIDR and whether it is worth your one submission of the year. Tests risk, architecture, and experience. Does not write the paper. |
| [cidr-workflow](skills/cidr-workflow/) | Use when planning a CIDR submission: one August deadline, no rebuttal, an open-length final version, and early registration. Keeps co-authors' single slots safe. Does not write. |
| [cidr-writing-style](skills/cidr-writing-style/) | Use when writing a six-page CIDR paper that argues. Structures belief, crack, proposal, objection, and consequence, with names visible. Does not set type. |
| [cidr-related-work](skills/cidr-related-work/) | Use when citing in a CIDR paper where references count toward six pages. Finds who tried before, credits opponents, and fits it in a quarter page. Does not survey. |
| [cidr-experiments](skills/cidr-experiments/) | Use when choosing the one experiment, measurement, or story that supports a CIDR argument. Favors decisive over complete and labels what is conviction. Does not build benchmarks. |
| [cidr-reproducibility](skills/cidr-reproducibility/) | Use when keeping evidence behind a CIDR argument checkable: prototypes, price tables, incident notes, and judgments. Prepares for an expanded final version. Does not release code. |
| [cidr-supplementary](skills/cidr-supplementary/) | Use when fitting a CIDR submission into six pages including references and appendix, knowing the final version is unlimited. Decides what waits. Does not draft text. |
| [cidr-artifact](skills/cidr-artifact/) | Use when releasing a CIDR prototype, study data, or demo. The call has no artifact evaluation, so this keeps release honest about maturity. Does not harden software. |
| [cidr-submission](skills/cidr-submission/) | Use when auditing a CIDR PDF or demo video before upload. Checks names present, six pages with references and appendix, sigconf, and one submission per person. Does not refine the argument. |
| [cidr-review-process](skills/cidr-review-process/) | Use when a CIDR decision arrives. There is one round and no rebuttal, so it reads reviews of an argument and decides the fate of the idea. Does not write replies. |
| [cidr-author-response](skills/cidr-author-response/) | Use when someone wants to answer CIDR reviews. No rebuttal exists, so objections are answered in the paper before August, in the final version, or in the room. Does not message reviewers. |
| [cidr-camera-ready](skills/cidr-camera-ready/) | Use after CIDR acceptance to prepare an unlimited-length final version with the required CC-BY notice and check claims that age. Covers registration and presenter selection. Does not add unrelated results. |
| [cidr-oral](skills/cidr-oral/) | Use when preparing a CIDR talk for a single-track room of database builders, possibly given by the senior author the committee picks. Aims at argument. Does not handle demos. |
| [cidr-poster](skills/cidr-poster/) | Use when thinking about posters or demos at CIDR. The call offers papers and demos and no poster track, so this shapes a demo that argues. Does not prepare the paper talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/cidr/skills/* ~/.claude/skills/
cp -R packs/cidr/skills/* ~/.agents/skills/
cp -R packs/cidr/skills/* ~/.gemini/config/skills/
```
