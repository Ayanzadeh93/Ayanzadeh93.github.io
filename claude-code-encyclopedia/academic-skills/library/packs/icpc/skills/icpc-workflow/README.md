# icpc-workflow

Use when planning dates and owners for an ICPC 2027 submission or camera-ready, knowing which track windows have closed and which remain open as of December 2026. Does not write prose.

Venue: **ICPC** (Program comprehension).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icpc-workflow/` | `~/.claude/skills/icpc-workflow/` |
| Codex | `.agents/skills/icpc-workflow/` | `~/.agents/skills/icpc-workflow/` |
| Antigravity | `.agents/skills/icpc-workflow/` | `~/.gemini/config/skills/icpc-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icpc/skills/icpc-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icpc/skills/icpc-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icpc/skills/icpc-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track and to follow that page when they disagree.
