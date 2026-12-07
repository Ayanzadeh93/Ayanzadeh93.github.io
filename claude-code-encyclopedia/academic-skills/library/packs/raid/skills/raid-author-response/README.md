# raid-author-response

Use when an author wants to reply to RAID reviews, handle a chair query or an ethics question, or turn a rejection into a revision plan. Drafts text. Does not presume a rebuttal window.

Venue: **RAID** (Attacks, intrusions and defenses).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/raid-author-response/` | `~/.claude/skills/raid-author-response/` |
| Codex | `.agents/skills/raid-author-response/` | `~/.agents/skills/raid-author-response/` |
| Antigravity | `.agents/skills/raid-author-response/` | `~/.gemini/config/skills/raid-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/raid/skills/raid-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/raid/skills/raid-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/raid/skills/raid-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://raid2026.org/call.html and to follow that page when they disagree.
