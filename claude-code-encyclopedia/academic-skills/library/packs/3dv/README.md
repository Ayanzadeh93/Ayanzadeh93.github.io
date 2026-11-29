# 3DV skills

CORE 2026 rank: not A*, A, or B. See [by rank](../by-rank/) for why. The rank is not a submission rule.

The claim is about 3D: reconstruction, geometry, or 3D perception. A 2D detection paper belongs at CVPR, ICCV, or ECCV.

Call: https://3dv.org/

| Skill | What it does |
|---|---|
| [3dv-topic-selection](skills/3dv-topic-selection/) | Use when deciding whether 3DV is the right venue. Names the sibling venues and the claim that does not belong here. |
| [3dv-workflow](skills/3dv-workflow/) | Use when ordering work toward 3DV. Hands off to the stage skill instead of writing the paper. |
| [3dv-writing-style](skills/3dv-writing-style/) | Use when revising prose for 3DV. Does not check the PDF page count. |
| [3dv-related-work](skills/3dv-related-work/) | Use when drafting related work for 3DV. Keeps the sibling venues and third-person self-citation. |
| [3dv-experiments](skills/3dv-experiments/) | Use when choosing evidence for a 3DV claim. Does not fill the submission form. |
| [3dv-reproducibility](skills/3dv-reproducibility/) | Use when recording the split, metric, and command behind a 3DV result. |
| [3dv-supplementary](skills/3dv-supplementary/) | Use when splitting a 3DV paper between the main file and extra material. |
| [3dv-artifact](skills/3dv-artifact/) | Use when preparing an anonymous review artifact and a later public release for 3DV. |
| [3dv-submission](skills/3dv-submission/) | Use when auditing a 3DV manuscript before upload. Checks the live call, the template, and anonymity. |
| [3dv-review-process](skills/3dv-review-process/) | Use when reading 3DV reviews before any rewrite. Does not draft the response. |
| [3dv-author-response](skills/3dv-author-response/) | Use when writing the 3DV author response or revision. Stays inside the live limit and does not add a new claim. |
| [3dv-camera-ready](skills/3dv-camera-ready/) | Use after acceptance at 3DV to restore names and apply only the edits the response promised. |
| [3dv-oral](skills/3dv-oral/) | Use when cutting an accepted 3DV paper into the assigned talk slot. |
| [3dv-poster](skills/3dv-poster/) | Use when laying out a 3DV poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/3dv/skills/* ~/.claude/skills/
cp -R packs/3dv/skills/* ~/.agents/skills/
cp -R packs/3dv/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
