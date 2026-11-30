# cikm-author-response

Use when someone expects a CIKM rebuttal. The 2026 schedule has none, so this answers objections inside the paper beforehand and structures the revision afterwards. Does not address reviewers.

Venue: **CIKM** (Information and knowledge management).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cikm-author-response/` | `~/.claude/skills/cikm-author-response/` |
| Codex | `.agents/skills/cikm-author-response/` | `~/.agents/skills/cikm-author-response/` |
| Antigravity | `.agents/skills/cikm-author-response/` | `~/.gemini/config/skills/cikm-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cikm/skills/cikm-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cikm/skills/cikm-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cikm/skills/cikm-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://cikm2026.diag.uniroma1.it/full-research-papers/ and to follow that page when they disagree.
