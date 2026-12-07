# msr-poster

Use when preparing an MSR industry track poster or an optional poster for another track, without assuming a board size. Does not design graphics files.

Venue: **MSR** (Mining software repositories).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/msr-poster/` | `~/.claude/skills/msr-poster/` |
| Codex | `.agents/skills/msr-poster/` | `~/.agents/skills/msr-poster/` |
| Antigravity | `.agents/skills/msr-poster/` | `~/.gemini/config/skills/msr-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/msr/skills/msr-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/msr/skills/msr-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/msr/skills/msr-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.msrconf.org/track/msr-2027-technical-papers and to follow that page when they disagree.
