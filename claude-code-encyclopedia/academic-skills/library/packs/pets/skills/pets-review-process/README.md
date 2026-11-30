# pets-review-process

Use when reading PoPETs quick rejects, early rejects, reviews, meta-reviews, and the revise decision with its editor. Plans schedule and eligibility. Does not write rebuttals.

Venue: **PETS** (Privacy enhancing technologies).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/pets-review-process/` | `~/.claude/skills/pets-review-process/` |
| Codex | `.agents/skills/pets-review-process/` | `~/.agents/skills/pets-review-process/` |
| Antigravity | `.agents/skills/pets-review-process/` | `~/.gemini/config/skills/pets-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/pets/skills/pets-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/pets/skills/pets-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/pets/skills/pets-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://petsymposium.org/cfp27.php and to follow that page when they disagree.
