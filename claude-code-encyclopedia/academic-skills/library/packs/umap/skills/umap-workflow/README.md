# umap-workflow

Use when scheduling a UMAP 2027 submission: study timeline, ethics approval, author order freeze, abstract, paper, rebuttal, camera-ready, registration and visa steps. Plans and assigns. Does not write.

Venue: **UMAP** (User modeling and personalization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/umap-workflow/` | `~/.claude/skills/umap-workflow/` |
| Codex | `.agents/skills/umap-workflow/` | `~/.agents/skills/umap-workflow/` |
| Antigravity | `.agents/skills/umap-workflow/` | `~/.gemini/config/skills/umap-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/umap/skills/umap-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/umap/skills/umap-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/umap/skills/umap-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://um.org/umap2027/call-for-full-and-short-paper/ and to follow that page when they disagree.
