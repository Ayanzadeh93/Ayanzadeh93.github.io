# ismb-supplementary

Use when deciding whether an ISMB paper needs a supplement, and preparing the single separate file that OUP publishes as received. Does not move essential methods out of the paper.

Venue: **ISMB** (Bioinformatics and computational biology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ismb-supplementary/` | `~/.claude/skills/ismb-supplementary/` |
| Codex | `.agents/skills/ismb-supplementary/` | `~/.agents/skills/ismb-supplementary/` |
| Antigravity | `.agents/skills/ismb-supplementary/` | `~/.gemini/config/skills/ismb-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ismb/skills/ismb-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ismb/skills/ismb-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ismb/skills/ismb-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.iscb.org/ismbeccb2027/call-for-submissions/proceedings and to follow that page when they disagree.
