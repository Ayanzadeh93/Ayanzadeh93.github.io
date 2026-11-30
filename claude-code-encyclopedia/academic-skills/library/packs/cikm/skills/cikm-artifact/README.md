# cikm-artifact

Use when sharing CIKM code, corpora, indexes, or knowledge with reviewers or after acceptance. The full paper call encourages sharing and describes no badges. Does not certify results.

Venue: **CIKM** (Information and knowledge management).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cikm-artifact/` | `~/.claude/skills/cikm-artifact/` |
| Codex | `.agents/skills/cikm-artifact/` | `~/.agents/skills/cikm-artifact/` |
| Antigravity | `.agents/skills/cikm-artifact/` | `~/.gemini/config/skills/cikm-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cikm/skills/cikm-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cikm/skills/cikm-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cikm/skills/cikm-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://cikm2026.diag.uniroma1.it/full-research-papers/ and to follow that page when they disagree.
