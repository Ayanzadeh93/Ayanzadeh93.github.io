# IMWUT skills

Not a CORE conference rank. IMWUT is a journal. Browse [by rank](../by-rank/).

New submissions are listed for February 1, May 1, and November 1, 23:59 AoE. Double-blind. The ethics certification box is required. Accepted papers are invited to present at UbiComp/ISWC. Run skills/shared/study-ethics before submission.

Call: https://dl.acm.org/journal/imwut/author-guidelines

| Skill | What it does |
|---|---|
| [imwut-topic-selection](skills/imwut-topic-selection/) | Use when deciding whether IMWUT is the right venue. Names the sibling venues and the claim that does not belong here. |
| [imwut-workflow](skills/imwut-workflow/) | Use when ordering work toward IMWUT. Hands off to the stage skill instead of writing the paper. |
| [imwut-writing-style](skills/imwut-writing-style/) | Use when revising prose for IMWUT. Does not check the PDF page count. |
| [imwut-related-work](skills/imwut-related-work/) | Use when drafting related work for IMWUT. Keeps the sibling venues and third-person self-citation. |
| [imwut-experiments](skills/imwut-experiments/) | Use when choosing evidence for an IMWUT claim. Does not fill the submission form. |
| [imwut-reproducibility](skills/imwut-reproducibility/) | Use when recording the split, metric, and command behind an IMWUT result. |
| [imwut-supplementary](skills/imwut-supplementary/) | Use when splitting an IMWUT paper between the main file and extra material. |
| [imwut-artifact](skills/imwut-artifact/) | Use when preparing an anonymous review artifact and a later public release for IMWUT. |
| [imwut-submission](skills/imwut-submission/) | Use when auditing an IMWUT manuscript before upload. Checks the live call, the template, and anonymity. |
| [imwut-review-process](skills/imwut-review-process/) | Use when reading IMWUT reviews before any rewrite. Does not draft the response. |
| [imwut-author-response](skills/imwut-author-response/) | Use when writing the IMWUT author response or revision. Stays inside the live limit and does not add a new claim. |
| [imwut-camera-ready](skills/imwut-camera-ready/) | Use after acceptance at IMWUT to restore names and apply only the edits the response promised. |
| [imwut-oral](skills/imwut-oral/) | Use when cutting an accepted IMWUT paper into the assigned talk slot. |
| [imwut-poster](skills/imwut-poster/) | Use when laying out an IMWUT poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/imwut/skills/* ~/.claude/skills/
cp -R packs/imwut/skills/* ~/.agents/skills/
cp -R packs/imwut/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
