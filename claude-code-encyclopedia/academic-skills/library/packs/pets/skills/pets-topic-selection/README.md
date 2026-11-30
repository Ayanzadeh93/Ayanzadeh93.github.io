# pets-topic-selection

Use when deciding whether privacy work fits PoPETs scope as refined for 2027, choosing article or SoK, and picking one of four issues. Guards against quick rejection. Does not write.

Venue: **PETS** (Privacy enhancing technologies).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/pets-topic-selection/` | `~/.claude/skills/pets-topic-selection/` |
| Codex | `.agents/skills/pets-topic-selection/` | `~/.agents/skills/pets-topic-selection/` |
| Antigravity | `.agents/skills/pets-topic-selection/` | `~/.gemini/config/skills/pets-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/pets/skills/pets-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/pets/skills/pets-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/pets/skills/pets-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://petsymposium.org/cfp27.php and to follow that page when they disagree.
