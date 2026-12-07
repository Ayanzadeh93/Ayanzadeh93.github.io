# ismb-submission

Use when auditing the final ISMB Proceedings PDF and EasyChair entry before 14 January: 9 pages, structured abstract, code link, areas, bib file and corresponding author. Does not edit.

Venue: **ISMB** (Bioinformatics and computational biology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ismb-submission/` | `~/.claude/skills/ismb-submission/` |
| Codex | `.agents/skills/ismb-submission/` | `~/.agents/skills/ismb-submission/` |
| Antigravity | `.agents/skills/ismb-submission/` | `~/.gemini/config/skills/ismb-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ismb/skills/ismb-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ismb/skills/ismb-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ismb/skills/ismb-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.iscb.org/ismbeccb2027/call-for-submissions/proceedings and to follow that page when they disagree.
