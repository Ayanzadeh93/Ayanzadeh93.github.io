# pets-poster

Use when showing PoPETs work as a poster, demo, or HotPETs talk to a privacy community. Makes the remaining leak visible and protects participants. Does not invent a poster call.

Venue: **PETS** (Privacy enhancing technologies).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/pets-poster/` | `~/.claude/skills/pets-poster/` |
| Codex | `.agents/skills/pets-poster/` | `~/.agents/skills/pets-poster/` |
| Antigravity | `.agents/skills/pets-poster/` | `~/.gemini/config/skills/pets-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/pets/skills/pets-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/pets/skills/pets-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/pets/skills/pets-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://petsymposium.org/cfp27.php and to follow that page when they disagree.
