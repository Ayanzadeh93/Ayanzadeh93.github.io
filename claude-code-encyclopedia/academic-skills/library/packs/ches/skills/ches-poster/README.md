# ches-poster

Use when showing cryptographic hardware work on a poster or bench demo, at CHES or a project day. A trace people can read and a safe demonstration. Does not invent a call.

Venue: **CHES** (Cryptographic hardware and embedded systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ches-poster/` | `~/.claude/skills/ches-poster/` |
| Codex | `.agents/skills/ches-poster/` | `~/.agents/skills/ches-poster/` |
| Antigravity | `.agents/skills/ches-poster/` | `~/.gemini/config/skills/ches-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ches/skills/ches-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ches/skills/ches-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ches/skills/ches-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://ches.iacr.org/2027/callforpapers.php and to follow that page when they disagree.
