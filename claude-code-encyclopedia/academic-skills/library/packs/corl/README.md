# CoRL skills

CORE 2026 rank: unranked. Browse [by rank](../by-rank/). The rank is not a submission rule.

The claim connects a learning method to a robot or a control problem. A vision-only paper or a pure theory paper is a weak fit.

Call: https://sites.google.com/corl.org/corl2026/contributions/instruction-for-authors

| Skill | What it does |
|---|---|
| [corl-topic-selection](skills/corl-topic-selection/) | Use when deciding whether CoRL is the right venue. Names the sibling venues and the claim that does not belong here. |
| [corl-workflow](skills/corl-workflow/) | Use when ordering work toward CoRL. Hands off to the stage skill instead of writing the paper. |
| [corl-writing-style](skills/corl-writing-style/) | Use when revising prose for CoRL. Does not check the PDF page count. |
| [corl-related-work](skills/corl-related-work/) | Use when drafting related work for CoRL. Keeps the sibling venues and third-person self-citation. |
| [corl-experiments](skills/corl-experiments/) | Use when choosing evidence for a CoRL claim. Does not fill the submission form. |
| [corl-reproducibility](skills/corl-reproducibility/) | Use when recording the split, metric, and command behind a CoRL result. |
| [corl-supplementary](skills/corl-supplementary/) | Use when splitting a CoRL paper between the main file and extra material. |
| [corl-artifact](skills/corl-artifact/) | Use when preparing an anonymous review artifact and a later public release for CoRL. |
| [corl-submission](skills/corl-submission/) | Use when auditing a CoRL manuscript before upload. Checks the live call, the template, and anonymity. |
| [corl-review-process](skills/corl-review-process/) | Use when reading CoRL reviews before any rewrite. Does not draft the response. |
| [corl-author-response](skills/corl-author-response/) | Use when writing the CoRL author response or revision. Stays inside the live limit and does not add a new claim. |
| [corl-camera-ready](skills/corl-camera-ready/) | Use after acceptance at CoRL to restore names and apply only the edits the response promised. |
| [corl-oral](skills/corl-oral/) | Use when cutting an accepted CoRL paper into the assigned talk slot. |
| [corl-poster](skills/corl-poster/) | Use when laying out a CoRL poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/corl/skills/* ~/.claude/skills/
cp -R packs/corl/skills/* ~/.agents/skills/
cp -R packs/corl/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
