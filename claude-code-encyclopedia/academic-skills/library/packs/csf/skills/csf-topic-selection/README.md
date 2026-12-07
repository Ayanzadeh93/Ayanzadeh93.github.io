# csf-topic-selection

Use when asking whether a security or privacy result is foundational enough for CSF, whether it is a regular, SoK or challenge paper, and how it compares with S&P, CCS, POPL, CAV or CRYPTO. Does not write it.

Venue: **CSF** (Foundations of computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/csf-topic-selection/` | `~/.claude/skills/csf-topic-selection/` |
| Codex | `.agents/skills/csf-topic-selection/` | `~/.agents/skills/csf-topic-selection/` |
| Antigravity | `.agents/skills/csf-topic-selection/` | `~/.gemini/config/skills/csf-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/csf/skills/csf-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/csf/skills/csf-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/csf/skills/csf-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://csf2027.ieee-security.org/cfp.html and to follow that page when they disagree.
