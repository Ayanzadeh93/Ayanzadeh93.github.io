# eurosys-review-process

Use when interpreting EuroSys reviews, a tentative accept, a revise and resubmit offer, or a rejection with its lock. Turns comments into a decision. Does not write the reply.

Venue: **EuroSys** (Computer systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosys-review-process/` | `~/.claude/skills/eurosys-review-process/` |
| Codex | `.agents/skills/eurosys-review-process/` | `~/.agents/skills/eurosys-review-process/` |
| Antigravity | `.agents/skills/eurosys-review-process/` | `~/.gemini/config/skills/eurosys-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosys/skills/eurosys-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosys/skills/eurosys-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosys/skills/eurosys-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.eurosys.org/cfp.html and to follow that page when they disagree.
