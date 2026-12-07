# umap-writing-style

Use when writing a UMAP paper readable by both AI and HCI reviewers: stating the user model plainly, naming who benefits, keeping claims about users within the evidence, and the ethics discussion. Does not format.

Venue: **UMAP** (User modeling and personalization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/umap-writing-style/` | `~/.claude/skills/umap-writing-style/` |
| Codex | `.agents/skills/umap-writing-style/` | `~/.agents/skills/umap-writing-style/` |
| Antigravity | `.agents/skills/umap-writing-style/` | `~/.gemini/config/skills/umap-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/umap/skills/umap-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/umap/skills/umap-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/umap/skills/umap-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://um.org/umap2027/call-for-full-and-short-paper/ and to follow that page when they disagree.
