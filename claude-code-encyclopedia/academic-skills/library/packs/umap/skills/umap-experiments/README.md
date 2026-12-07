# umap-experiments

Use when planning UMAP evaluations: offline tests, user studies, longitudinal and field work, simulated users with validation, subgroup effects and appropriate statistics. Does not run studies.

Venue: **UMAP** (User modeling and personalization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/umap-experiments/` | `~/.claude/skills/umap-experiments/` |
| Codex | `.agents/skills/umap-experiments/` | `~/.agents/skills/umap-experiments/` |
| Antigravity | `.agents/skills/umap-experiments/` | `~/.gemini/config/skills/umap-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/umap/skills/umap-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/umap/skills/umap-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/umap/skills/umap-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://um.org/umap2027/call-for-full-and-short-paper/ and to follow that page when they disagree.
