# asiaccs-supplementary

Use when dividing an AsiaCCS paper between 12 pages and 10 more for references and appendices, including the Open Science and Ethics appendices. Does not write them.

Venue: **AsiaCCS** (Computer and communications security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/asiaccs-supplementary/` | `~/.claude/skills/asiaccs-supplementary/` |
| Codex | `.agents/skills/asiaccs-supplementary/` | `~/.agents/skills/asiaccs-supplementary/` |
| Antigravity | `.agents/skills/asiaccs-supplementary/` | `~/.gemini/config/skills/asiaccs-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/asiaccs/skills/asiaccs-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/asiaccs/skills/asiaccs-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/asiaccs/skills/asiaccs-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://asiaccs2027.cityu.edu.mo/call-for-papers/ and to follow that page when they disagree.
