# icwsm-review-process

Use when explaining how ICWSM reviews and decides: double-blind and single-blind types, accept, revise-and-resubmit and reject, the six-month rule and desk rejection. Does not predict decisions.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-review-process/` | `~/.claude/skills/icwsm-review-process/` |
| Codex | `.agents/skills/icwsm-review-process/` | `~/.agents/skills/icwsm-review-process/` |
| Antigravity | `.agents/skills/icwsm-review-process/` | `~/.gemini/config/skills/icwsm-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
