# umap-topic-selection

Use when asking whether work is really about modeling or adapting to users, and choosing between a UMAP long paper, short paper, late-breaking result, demo or another venue such as RecSys, IUI or CHI. Does not draft.

Venue: **UMAP** (User modeling and personalization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/umap-topic-selection/` | `~/.claude/skills/umap-topic-selection/` |
| Codex | `.agents/skills/umap-topic-selection/` | `~/.agents/skills/umap-topic-selection/` |
| Antigravity | `.agents/skills/umap-topic-selection/` | `~/.gemini/config/skills/umap-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/umap/skills/umap-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/umap/skills/umap-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/umap/skills/umap-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://um.org/umap2027/call-for-full-and-short-paper/ and to follow that page when they disagree.
