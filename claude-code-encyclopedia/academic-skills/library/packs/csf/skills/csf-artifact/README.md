# csf-artifact

Use when packaging a CSF verification tool, model suite or mechanisation for reviewers and for later public release, without claiming badges. Does not run an evaluation committee.

Venue: **CSF** (Foundations of computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/csf-artifact/` | `~/.claude/skills/csf-artifact/` |
| Codex | `.agents/skills/csf-artifact/` | `~/.agents/skills/csf-artifact/` |
| Antigravity | `.agents/skills/csf-artifact/` | `~/.gemini/config/skills/csf-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/csf/skills/csf-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/csf/skills/csf-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/csf/skills/csf-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://csf2027.ieee-security.org/cfp.html and to follow that page when they disagree.
