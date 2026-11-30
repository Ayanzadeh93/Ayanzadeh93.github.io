# pets-reproducibility

Use when keeping PoPETs experiments repeatable and minimal in personal data, with logs of AI use, seeds, privacy accounting, and consent, through up to four months of revision. Does not release.

Venue: **PETS** (Privacy enhancing technologies).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/pets-reproducibility/` | `~/.claude/skills/pets-reproducibility/` |
| Codex | `.agents/skills/pets-reproducibility/` | `~/.agents/skills/pets-reproducibility/` |
| Antigravity | `.agents/skills/pets-reproducibility/` | `~/.gemini/config/skills/pets-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/pets/skills/pets-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/pets/skills/pets-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/pets/skills/pets-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://petsymposium.org/cfp27.php and to follow that page when they disagree.
