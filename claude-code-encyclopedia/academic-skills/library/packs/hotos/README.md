# HotOS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about HotOS

A discussion workshop every two years. Position papers of five pages, favored when they stimulate reflection and can open a line of inquiry for several papers by different authors. Double blind with a project name that differs from any public one. Two invitations per accepted paper. Panel proposals share the deadline.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

Stored length: 5 pages including figures and tables, references unlimited, 10-point type on 12-point leading. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [hotos-topic-selection](skills/hotos-topic-selection/) | Use when deciding whether a systems idea is a HotOS position paper: a direction others can follow, an argument with an opponent, early enough to profit from a room. Does not draft. |
| [hotos-workflow](skills/hotos-workflow/) | Use when planning a HotOS submission over a few weeks of arguing, writing, anonymizing, and a May workshop with limited places. Does not write the paper. |
| [hotos-writing-style](skills/hotos-writing-style/) | Use when writing a HotOS position: a claim in the first paragraph, an honest opponent, evidence as argument, questions at the end. Includes AI policy. Does not trim. |
| [hotos-related-work](skills/hotos-related-work/) | Use when locating a HotOS position in older debates, crediting who said it before, and handling earlier public versions under another project name. Does not survey. |
| [hotos-experiments](skills/hotos-experiments/) | Use when choosing the small evidence a HotOS position needs: one embarrassing measurement, an envelope calculation, a sketch that can be attacked. Does not build a system. |
| [hotos-reproducibility](skills/hotos-reproducibility/) | Use when keeping the few numbers, sources, and drafts behind a HotOS paper so that a claim made in the room can be supported months later. Does not package. |
| [hotos-supplementary](skills/hotos-supplementary/) | Use when bringing a HotOS paper to five pages at 10 on 12 points without tricks and without appendix, and choosing what to lose. Does not write. |
| [hotos-artifact](skills/hotos-artifact/) | Use when deciding what to release with a HotOS paper so that others can start: problem list, benchmarks, traces, envelope script. No evaluation exists. Does not build a prototype. |
| [hotos-submission](skills/hotos-submission/) | Use when auditing a HotOS PDF: five pages, 10 point, page numbers, anonymous page 1, project name different from public ones, hard deadline. Does not edit. |
| [hotos-review-process](skills/hotos-review-process/) | Use when reading HotOS reviews or a rejection: discussion value over completeness, no response phase in the call, and where a position goes next. Does not appeal. |
| [hotos-author-response](skills/hotos-author-response/) | Use when HotOS authors need to answer objections: no response phase is announced, so in the text, in the camera-ready, and in the room. Does not write rebuttals to reviewers. |
| [hotos-camera-ready](skills/hotos-camera-ready/) | Use after HotOS acceptance to revise in three weeks for readers who will discuss it: names and real project name restored, length, ORCID, open access. Does not add results. |
| [hotos-oral](skills/hotos-oral/) | Use when preparing a HotOS presentation that starts a discussion: claim, crack, argument in steps, open questions, then listening. Does not assume a slot. |
| [hotos-poster](skills/hotos-poster/) | Use when a HotOS idea should be shown as a poster or wall sheet, at the workshop if a session is announced or at a group's own venue. A debate map. Does not invent a session. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/hotos/skills/* ~/.claude/skills/
cp -R packs/hotos/skills/* ~/.agents/skills/
cp -R packs/hotos/skills/* ~/.gemini/config/skills/
```
