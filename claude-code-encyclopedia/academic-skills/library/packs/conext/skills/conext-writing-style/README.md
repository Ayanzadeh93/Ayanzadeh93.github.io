# conext-writing-style

Use when writing or tightening CoNEXT prose for PACMNET readers. Frames the problem on a path, states who deploys, and drafts the ethics statement. Does not compute page limits.

Venue: **CoNEXT** (Networking).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/conext-writing-style/` | `~/.claude/skills/conext-writing-style/` |
| Codex | `.agents/skills/conext-writing-style/` | `~/.agents/skills/conext-writing-style/` |
| Antigravity | `.agents/skills/conext-writing-style/` | `~/.gemini/config/skills/conext-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/conext/skills/conext-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/conext/skills/conext-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/conext/skills/conext-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/co-next/2027/#!/cfp and to follow that page when they disagree.
