# csf-poster

Use when a CSF author is asked for a poster or wants a one-page visual for a session or workshop conversation. Does not assume CSF 2027 holds a poster session.

Venue: **CSF** (Foundations of computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/csf-poster/` | `~/.claude/skills/csf-poster/` |
| Codex | `.agents/skills/csf-poster/` | `~/.agents/skills/csf-poster/` |
| Antigravity | `.agents/skills/csf-poster/` | `~/.gemini/config/skills/csf-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/csf/skills/csf-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/csf/skills/csf-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/csf/skills/csf-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://csf2027.ieee-security.org/cfp.html and to follow that page when they disagree.
