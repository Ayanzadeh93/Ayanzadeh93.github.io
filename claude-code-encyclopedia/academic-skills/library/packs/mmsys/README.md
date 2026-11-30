# MMSys skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about MMSys

The research track has two rounds, and a first-round paper may be told to revise and resubmit, with a response to reviewers, by the second deadline. AI used in the research must be described in the methods. Software, datasets, demos, special sessions, and a doctoral symposium have separate calls with separate lengths, and some are not blind.

Call: https://2027.acmmmsys.org/research-track.html

Stored length: 10 pages plus references in the research track, two-column `sigconf`. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [mmsys-topic-selection](skills/mmsys-topic-selection/) | Use when choosing whether and where in MMSys a piece of multimedia work fits: research, special session, open source and datasets, demo, or doctoral. Tests the system in the media. Does not format files. |
| [mmsys-workflow](skills/mmsys-workflow/) | Use when planning an MMSys paper through two rounds and a possible revise-and-resubmit, or aiming at the January tracks. Orders content, traces, and subjective tests. Does not write. |
| [mmsys-writing-style](skills/mmsys-writing-style/) | Use when writing MMSys papers: opening with a visible failure, describing pipelines precisely, and reporting AI in the methods. Does not apply page limits. |
| [mmsys-related-work](skills/mmsys-related-work/) | Use when comparing MMSys work with streaming, coding, XR, and quality literature. Makes players, ladders, and traces comparable and cites blind. Does not select test clips. |
| [mmsys-experiments](skills/mmsys-experiments/) | Use when designing MMSys experiments on streaming, coding, XR, generated media, or machine consumers. Covers traces, subjective tests, and timing. Does not archive runs. |
| [mmsys-reproducibility](skills/mmsys-reproducibility/) | Use when keeping track of clips, encodes, traces, players, and ratings behind MMSys results. Makes every plotted session traceable. Does not prepare the public package. |
| [mmsys-supplementary](skills/mmsys-supplementary/) | Use when an MMSys paper exceeds its limit or wants to attach video. Applies each track's length and keeps the research paper self-contained. Does not build repositories. |
| [mmsys-artifact](skills/mmsys-artifact/) | Use when preparing an MMSys dataset, tool, or the release that goes with a research paper. Follows the Open Source Software and Datasets call. Does not write the research claims. |
| [mmsys-submission](skills/mmsys-submission/) | Use when auditing an MMSys submission against its track. Selects the right class line and blinding rule, checks 10 pages, methods disclosure, and video metadata. Does not change content. |
| [mmsys-review-process](skills/mmsys-review-process/) | Use when an MMSys decision arrives: accept, revise and resubmit, or reject. Reads reviews by the stated criteria and counts days to the second deadline. Does not draft the response. |
| [mmsys-author-response](skills/mmsys-author-response/) | Use when preparing the MMSys Revise and Resubmit package of revision and response. States that no rebuttal is described before decisions. Does not run experiments. |
| [mmsys-camera-ready](skills/mmsys-camera-ready/) | Use after acceptance in any MMSys track. Handles the common date, names by track, media rights, and release. Does not revise findings. |
| [mmsys-oral](skills/mmsys-oral/) | Use when preparing an MMSys talk in Ghent. Plans for projection, sound, and playback that may betray the result. Does not make the demo. |
| [mmsys-poster](skills/mmsys-poster/) | Use when presenting at an MMSys demo table, doctoral poster session, or other board. Applies the published demo and doctoral rules. Does not write the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/mmsys/skills/* ~/.claude/skills/
cp -R packs/mmsys/skills/* ~/.agents/skills/
cp -R packs/mmsys/skills/* ~/.gemini/config/skills/
```
