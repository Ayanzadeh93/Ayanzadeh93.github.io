# hotos-submission

Use when auditing a HotOS PDF: five pages, 10 point, page numbers, anonymous page 1, project name different from public ones, hard deadline. Does not edit.

Venue: **HotOS** (Computer systems, position papers).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hotos-submission/` | `~/.claude/skills/hotos-submission/` |
| Codex | `.agents/skills/hotos-submission/` | `~/.agents/skills/hotos-submission/` |
| Antigravity | `.agents/skills/hotos-submission/` | `~/.gemini/config/skills/hotos-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hotos/skills/hotos-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hotos/skills/hotos-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hotos/skills/hotos-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigops.org/s/conferences/hotos/2027/cfp.html and to follow that page when they disagree.
