# pets-camera-ready

Use after PoPETs acceptance: main.tex in the 2027 template under TeX Live 2026, acknowledgements with funding, metadata.json, licence, ZIP. Keeps 13 pages. Does not change results.

Venue: **PETS** (Privacy enhancing technologies).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/pets-camera-ready/` | `~/.claude/skills/pets-camera-ready/` |
| Codex | `.agents/skills/pets-camera-ready/` | `~/.agents/skills/pets-camera-ready/` |
| Antigravity | `.agents/skills/pets-camera-ready/` | `~/.gemini/config/skills/pets-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/pets/skills/pets-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/pets/skills/pets-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/pets/skills/pets-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://petsymposium.org/cfp27.php and to follow that page when they disagree.
