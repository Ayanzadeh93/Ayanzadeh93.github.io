# pets-experiments

Use when designing PoPETs evaluation: privacy-relevant data, adaptive adversaries, base rates, differential privacy accounting, user studies, and cost in a real application. Does not approve ethics.

Venue: **PETS** (Privacy enhancing technologies).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/pets-experiments/` | `~/.claude/skills/pets-experiments/` |
| Codex | `.agents/skills/pets-experiments/` | `~/.agents/skills/pets-experiments/` |
| Antigravity | `.agents/skills/pets-experiments/` | `~/.gemini/config/skills/pets-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/pets/skills/pets-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/pets/skills/pets-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/pets/skills/pets-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://petsymposium.org/cfp27.php and to follow that page when they disagree.
