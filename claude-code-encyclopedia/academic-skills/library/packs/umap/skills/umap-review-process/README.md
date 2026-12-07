# umap-review-process

Use when explaining how UMAP 2027 assesses papers: double-blind long and short review, criteria, length comments, desk rejection grounds, rebuttal and the lighter review for other tracks. Does not predict acceptance.

Venue: **UMAP** (User modeling and personalization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/umap-review-process/` | `~/.claude/skills/umap-review-process/` |
| Codex | `.agents/skills/umap-review-process/` | `~/.agents/skills/umap-review-process/` |
| Antigravity | `.agents/skills/umap-review-process/` | `~/.gemini/config/skills/umap-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/umap/skills/umap-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/umap/skills/umap-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/umap/skills/umap-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://um.org/umap2027/call-for-full-and-short-paper/ and to follow that page when they disagree.
