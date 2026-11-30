# ecoop-author-response

Use when writing an ECOOP response, which has no length limit, or the cover note of a revision. Orders by truth, answers with programs and pointers. Does not run new studies.

Venue: **ECOOP** (Programming languages and systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ecoop-author-response/` | `~/.claude/skills/ecoop-author-response/` |
| Codex | `.agents/skills/ecoop-author-response/` | `~/.agents/skills/ecoop-author-response/` |
| Antigravity | `.agents/skills/ecoop-author-response/` | `~/.gemini/config/skills/ecoop-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ecoop/skills/ecoop-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ecoop/skills/ecoop-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ecoop/skills/ecoop-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.ecoop.org/track/ecoop-2027-technical-papers and to follow that page when they disagree.
