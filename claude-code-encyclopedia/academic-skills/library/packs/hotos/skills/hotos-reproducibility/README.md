# hotos-reproducibility

Use when keeping the few numbers, sources, and drafts behind a HotOS paper so that a claim made in the room can be supported months later. Does not package.

Venue: **HotOS** (Computer systems, position papers).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hotos-reproducibility/` | `~/.claude/skills/hotos-reproducibility/` |
| Codex | `.agents/skills/hotos-reproducibility/` | `~/.agents/skills/hotos-reproducibility/` |
| Antigravity | `.agents/skills/hotos-reproducibility/` | `~/.gemini/config/skills/hotos-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hotos/skills/hotos-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hotos/skills/hotos-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hotos/skills/hotos-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigops.org/s/conferences/hotos/2027/cfp.html and to follow that page when they disagree.
