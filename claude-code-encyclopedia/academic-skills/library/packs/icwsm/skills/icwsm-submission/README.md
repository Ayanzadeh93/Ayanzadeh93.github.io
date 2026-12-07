# icwsm-submission

Use when checking an ICWSM PDF and PCS entry: page limit with references, checklist in place, AAAI two-column US Letter, anonymity by type, AI disclosure and history documents. Does not edit the paper.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-submission/` | `~/.claude/skills/icwsm-submission/` |
| Codex | `.agents/skills/icwsm-submission/` | `~/.agents/skills/icwsm-submission/` |
| Antigravity | `.agents/skills/icwsm-submission/` | `~/.gemini/config/skills/icwsm-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
