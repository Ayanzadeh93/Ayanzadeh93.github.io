# umap-related-work

Use when positioning UMAP work in user modeling, recommender, HCI and learning literature, writing anonymous self-citations, handling preprints and fitting references in two pages. Does not search for you.

Venue: **UMAP** (User modeling and personalization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/umap-related-work/` | `~/.claude/skills/umap-related-work/` |
| Codex | `.agents/skills/umap-related-work/` | `~/.agents/skills/umap-related-work/` |
| Antigravity | `.agents/skills/umap-related-work/` | `~/.gemini/config/skills/umap-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/umap/skills/umap-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/umap/skills/umap-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/umap/skills/umap-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://um.org/umap2027/call-for-full-and-short-paper/ and to follow that page when they disagree.
