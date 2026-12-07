# aistats-author-response

Use when drafting an AISTATS rebuttal: 5,000 characters per review, 2,500 for the preliminary meta-review, replies to the AI review, no links. Does not fabricate analyses.

Venue: **AISTATS** (Artificial intelligence and statistics).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aistats-author-response/` | `~/.claude/skills/aistats-author-response/` |
| Codex | `.agents/skills/aistats-author-response/` | `~/.agents/skills/aistats-author-response/` |
| Antigravity | `.agents/skills/aistats-author-response/` | `~/.gemini/config/skills/aistats-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aistats/skills/aistats-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aistats/skills/aistats-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aistats/skills/aistats-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://virtual.aistats.org/Conferences/2027/CallForPapers and to follow that page when they disagree.
