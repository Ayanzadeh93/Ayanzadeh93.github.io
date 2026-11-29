# IROS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

IROS skills for a robot or a stated simulation. The 2026 call is 8 pages including references, a 6 MB PDF, and an optional 1-minute video. PaperPlaza only. Unofficial IROS sites are not a source.

Call: https://2026.ieee-iros.org/contribute/call-for-papers/

| Skill | What it does |
|---|---|
| [iros-artifact](skills/iros-artifact/) | Use when preparing an IROS code or data file for review and for a later public release. Keeps the review copy anonymous and under the upload cap. Does not audit the paper PDF. |
| [iros-author-response](skills/iros-author-response/) | Use when IROS has opened an author response. Answers only the points that can change the decision, inside the posted limit, with evidence already in hand. Does not start a new experiment. |
| [iros-camera-ready](skills/iros-camera-ready/) | Use after an IROS acceptance to produce the final PaperPlaza PDF. Removes the anonymous censor, restores authors, and adds only the edits the response promised. Does not add a new experiment. |
| [iros-experiments](skills/iros-experiments/) | Use when choosing IROS evidence for one robot claim. Covers the platform, the task, the baseline, and whether the run was on a robot or in simulation. Does not fill PaperPlaza. |
| [iros-oral](skills/iros-oral/) | Use when turning an accepted IROS paper into the assigned talk. Confirms the slot, states the robot and one result, and does not play an uncleared video. Does not design a poster. |
| [iros-poster](skills/iros-poster/) | Use when IROS assigns a poster or an interactive session. Confirms the board before choosing a size, then places the robot, the task, and one result. Does not build the talk. |
| [iros-related-work](skills/iros-related-work/) | Use when writing IROS related work. Covers IROS, ICRA, RSS, and CoRL, and keeps self-citations in the third person. Does not anonymize the bibliography. |
| [iros-reproducibility](skills/iros-reproducibility/) | Use when recording how an IROS robot or simulation result was produced. Covers the platform, the seed or the trial count, and what the video does not contain. Does not design the experiment. |
| [iros-review-process](skills/iros-review-process/) | Use when reading IROS reviews before any rewrite. Separates a factual error about the robot from a preference for a different platform. Does not draft a response. |
| [iros-submission](skills/iros-submission/) | Use when auditing an IROS PDF before PaperPlaza upload. Checks the 8-page cap including references, the 6 MB cap, the official template, and double-anonymous review. Does not write the paper or the video. |
| [iros-supplementary](skills/iros-supplementary/) | Use when deciding whether an IROS paper needs the optional one-minute video. Keeps the claim in the PDF and checks the video size, length, and anonymity. |
| [iros-topic-selection](skills/iros-topic-selection/) | Use when deciding whether a paper belongs at IROS rather than ICRA, RSS, or CoRL. Tests that the claim is about a robot or an intelligent robotic system, and labels simulation as simulation. Does not audit the PDF. |
| [iros-workflow](skills/iros-workflow/) | Use when ordering an IROS campaign from a frozen claim through PaperPlaza, the optional video, and the final PDF. Does not write those files. |
| [iros-writing-style](skills/iros-writing-style/) | Use when revising IROS prose. Puts the robot, the task, and the result on the first page, and refuses a simulation result written as a field result. Does not check the page count. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/iros/skills/* ~/.claude/skills/
cp -R packs/iros/skills/* ~/.agents/skills/
cp -R packs/iros/skills/* ~/.gemini/config/skills/
```
