# umap-oral

Use when preparing a UMAP presentation, including long-paper plenary talks, short-paper talks and the approved remote fallback with its backup video. Does not assume talk lengths.

Venue: **UMAP** (User modeling and personalization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/umap-oral/` | `~/.claude/skills/umap-oral/` |
| Codex | `.agents/skills/umap-oral/` | `~/.agents/skills/umap-oral/` |
| Antigravity | `.agents/skills/umap-oral/` | `~/.gemini/config/skills/umap-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/umap/skills/umap-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/umap/skills/umap-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/umap/skills/umap-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://um.org/umap2027/call-for-full-and-short-paper/ and to follow that page when they disagree.
