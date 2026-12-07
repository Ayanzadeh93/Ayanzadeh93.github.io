# csf-oral

Use when preparing a CSF talk that carries a definition, a theorem and its limits to a mixed audience of protocol, language and privacy researchers. Does not fix slot length.

Venue: **CSF** (Foundations of computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/csf-oral/` | `~/.claude/skills/csf-oral/` |
| Codex | `.agents/skills/csf-oral/` | `~/.agents/skills/csf-oral/` |
| Antigravity | `.agents/skills/csf-oral/` | `~/.gemini/config/skills/csf-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/csf/skills/csf-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/csf/skills/csf-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/csf/skills/csf-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://csf2027.ieee-security.org/cfp.html and to follow that page when they disagree.
