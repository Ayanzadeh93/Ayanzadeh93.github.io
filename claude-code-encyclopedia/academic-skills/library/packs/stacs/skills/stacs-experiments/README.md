# stacs-experiments

Use when a STACS theory paper includes experiments, computer-assisted case checks, SAT or LP certificates or worked computations and you need to decide what they support. Gives reporting rules. Does not replace proofs with measurements.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-experiments/` | `~/.claude/skills/stacs-experiments/` |
| Codex | `.agents/skills/stacs-experiments/` | `~/.agents/skills/stacs-experiments/` |
| Antigravity | `.agents/skills/stacs-experiments/` | `~/.gemini/config/skills/stacs-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
