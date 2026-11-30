# pets-author-response

Use when writing PoPETs rebuttals of 250 words for each review, summaries of changes, and notes to the revision editor. Corrects, answers, concedes. Does not promise new studies.

Venue: **PETS** (Privacy enhancing technologies).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/pets-author-response/` | `~/.claude/skills/pets-author-response/` |
| Codex | `.agents/skills/pets-author-response/` | `~/.agents/skills/pets-author-response/` |
| Antigravity | `.agents/skills/pets-author-response/` | `~/.gemini/config/skills/pets-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/pets/skills/pets-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/pets/skills/pets-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/pets/skills/pets-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://petsymposium.org/cfp27.php and to follow that page when they disagree.
