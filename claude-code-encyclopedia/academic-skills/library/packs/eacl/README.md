# EACL skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

EACL is a commitment target. A paper is reviewed through ACL Rolling Review (ARR) and then committed to EACL. `eacl-submission` audits the manuscript before the ARR upload, and `eacl-commitment` checks the commitment afterwards. The upload gates live in packs/arr/skills/arr-submission.

Call: https://aclrollingreview.org/cfp

| Skill | What it does |
|---|---|
| [eacl-topic-selection](skills/eacl-topic-selection/) | Use when deciding whether EACL is the right venue. Names the sibling venues and the claim that does not belong here. |
| [eacl-workflow](skills/eacl-workflow/) | Use when ordering work toward EACL. Hands off to the stage skill instead of writing the paper. |
| [eacl-writing-style](skills/eacl-writing-style/) | Use when revising prose for EACL. Does not check the PDF page count. |
| [eacl-related-work](skills/eacl-related-work/) | Use when drafting related work for EACL. Keeps the sibling venues and third-person self-citation. |
| [eacl-experiments](skills/eacl-experiments/) | Use when choosing evidence for an EACL claim. Does not fill the submission form. |
| [eacl-reproducibility](skills/eacl-reproducibility/) | Use when recording the split, metric, and command behind an EACL result. |
| [eacl-supplementary](skills/eacl-supplementary/) | Use when splitting an EACL paper between the main file and extra material. |
| [eacl-artifact](skills/eacl-artifact/) | Use when preparing an anonymous review artifact and a later public release for EACL. |
| [eacl-submission](skills/eacl-submission/) | Use when auditing an EACL manuscript before upload. Checks the live call, the template, and anonymity. |
| [eacl-commitment](skills/eacl-commitment/) | Use when committing an already reviewed ARR paper to EACL. Checks the commitment form. Does not replace arr-submission. |
| [eacl-review-process](skills/eacl-review-process/) | Use when reading EACL reviews before any rewrite. Does not draft the response. |
| [eacl-author-response](skills/eacl-author-response/) | Use when writing the EACL author response or revision. Stays inside the live limit and does not add a new claim. |
| [eacl-camera-ready](skills/eacl-camera-ready/) | Use after acceptance at EACL to restore names and apply only the edits the response promised. |
| [eacl-oral](skills/eacl-oral/) | Use when cutting an accepted EACL paper into the assigned talk slot. |
| [eacl-poster](skills/eacl-poster/) | Use when laying out an EACL poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/eacl/skills/* ~/.claude/skills/
cp -R packs/eacl/skills/* ~/.agents/skills/
cp -R packs/eacl/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
