# DIS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

The contribution is a design: a process, a study of practice, or a made thing. A benchmark paper is the wrong venue.

Call: https://dis.acm.org/

| Skill | What it does |
|---|---|
| [dis-topic-selection](skills/dis-topic-selection/) | Use when deciding whether DIS is the right venue. Names the sibling venues and the claim that does not belong here. |
| [dis-workflow](skills/dis-workflow/) | Use when ordering work toward DIS. Hands off to the stage skill instead of writing the paper. |
| [dis-writing-style](skills/dis-writing-style/) | Use when revising prose for DIS. Does not check the PDF page count. |
| [dis-related-work](skills/dis-related-work/) | Use when drafting related work for DIS. Keeps the sibling venues and third-person self-citation. |
| [dis-experiments](skills/dis-experiments/) | Use when choosing evidence for a DIS claim. Does not fill the submission form. |
| [dis-reproducibility](skills/dis-reproducibility/) | Use when recording the split, metric, and command behind a DIS result. |
| [dis-supplementary](skills/dis-supplementary/) | Use when splitting a DIS paper between the main file and extra material. |
| [dis-artifact](skills/dis-artifact/) | Use when preparing an anonymous review artifact and a later public release for DIS. |
| [dis-submission](skills/dis-submission/) | Use when auditing a DIS manuscript before upload. Checks the live call, the template, and anonymity. |
| [dis-review-process](skills/dis-review-process/) | Use when reading DIS reviews before any rewrite. Does not draft the response. |
| [dis-author-response](skills/dis-author-response/) | Use when writing the DIS author response or revision. Stays inside the live limit and does not add a new claim. |
| [dis-camera-ready](skills/dis-camera-ready/) | Use after acceptance at DIS to restore names and apply only the edits the response promised. |
| [dis-oral](skills/dis-oral/) | Use when cutting an accepted DIS paper into the assigned talk slot. |
| [dis-poster](skills/dis-poster/) | Use when laying out a DIS poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/dis/skills/* ~/.claude/skills/
cp -R packs/dis/skills/* ~/.agents/skills/
cp -R packs/dis/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
