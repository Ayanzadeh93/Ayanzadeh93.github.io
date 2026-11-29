# TACCESS skills

Not a CORE conference rank. TACCESS is a journal. Browse [by rank](../by-rank/).

TACCESS is the archival accessibility journal. A short conference demo is usually ASSETS or W4A. Run skills/shared/study-ethics when people are involved.

Call: https://dl.acm.org/journal/taccess

| Skill | What it does |
|---|---|
| [taccess-topic-selection](skills/taccess-topic-selection/) | Use when deciding whether TACCESS is the right venue. Names the sibling venues and the claim that does not belong here. |
| [taccess-workflow](skills/taccess-workflow/) | Use when ordering work toward TACCESS. Hands off to the stage skill instead of writing the paper. |
| [taccess-writing-style](skills/taccess-writing-style/) | Use when revising prose for TACCESS. Does not check the PDF page count. |
| [taccess-related-work](skills/taccess-related-work/) | Use when drafting related work for TACCESS. Keeps the sibling venues and third-person self-citation. |
| [taccess-experiments](skills/taccess-experiments/) | Use when choosing evidence for a TACCESS claim. Does not fill the submission form. |
| [taccess-reproducibility](skills/taccess-reproducibility/) | Use when recording the split, metric, and command behind a TACCESS result. |
| [taccess-supplementary](skills/taccess-supplementary/) | Use when splitting a TACCESS paper between the main file and extra material. |
| [taccess-artifact](skills/taccess-artifact/) | Use when preparing an anonymous review artifact and a later public release for TACCESS. |
| [taccess-submission](skills/taccess-submission/) | Use when auditing a TACCESS manuscript before upload. Checks the live call, the template, and anonymity. |
| [taccess-review-process](skills/taccess-review-process/) | Use when reading TACCESS reviews before any rewrite. Does not draft the response. |
| [taccess-author-response](skills/taccess-author-response/) | Use when writing the TACCESS author response or revision. Stays inside the live limit and does not add a new claim. |
| [taccess-camera-ready](skills/taccess-camera-ready/) | Use after acceptance at TACCESS to restore names and apply only the edits the response promised. |
| [taccess-oral](skills/taccess-oral/) | Use when cutting an accepted TACCESS paper into the assigned talk slot. |
| [taccess-poster](skills/taccess-poster/) | Use when laying out a TACCESS poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/taccess/skills/* ~/.claude/skills/
cp -R packs/taccess/skills/* ~/.agents/skills/
cp -R packs/taccess/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
