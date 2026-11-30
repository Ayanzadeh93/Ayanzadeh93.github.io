# pets-writing-style

Use when writing a PoPETs introduction and body for non-specialists: harm, threat model, guarantee in plain words, claims about populations, and limits. Places mandatory sections. Does not format.

Venue: **PETS** (Privacy enhancing technologies).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/pets-writing-style/` | `~/.claude/skills/pets-writing-style/` |
| Codex | `.agents/skills/pets-writing-style/` | `~/.agents/skills/pets-writing-style/` |
| Antigravity | `.agents/skills/pets-writing-style/` | `~/.gemini/config/skills/pets-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/pets/skills/pets-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/pets/skills/pets-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/pets/skills/pets-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://petsymposium.org/cfp27.php and to follow that page when they disagree.
