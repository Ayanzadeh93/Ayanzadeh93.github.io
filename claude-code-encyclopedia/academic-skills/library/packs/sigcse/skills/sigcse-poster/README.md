# sigcse-poster

Use when preparing a SIGCSE Technical Symposium poster: two-page abstract with its own rules, 36 by 48 inch print on a 4 by 8 foot board, two-hour session in person. Does not apply to papers.

Venue: **SIGCSE** (Computing education).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigcse-poster/` | `~/.claude/skills/sigcse-poster/` |
| Codex | `.agents/skills/sigcse-poster/` | `~/.agents/skills/sigcse-poster/` |
| Antigravity | `.agents/skills/sigcse-poster/` | `~/.gemini/config/skills/sigcse-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigcse/skills/sigcse-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigcse/skills/sigcse-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigcse/skills/sigcse-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1 and to follow that page when they disagree.
