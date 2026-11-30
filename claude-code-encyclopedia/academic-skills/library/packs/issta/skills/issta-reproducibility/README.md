# issta-reproducibility

Use when recording tool runs, subjects, triage, model calls, and seeds for an ISSTA study so that a reviewer can check them and a four-week revision can extend them. Does not publish.

Venue: **ISSTA** (Software testing and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/issta-reproducibility/` | `~/.claude/skills/issta-reproducibility/` |
| Codex | `.agents/skills/issta-reproducibility/` | `~/.agents/skills/issta-reproducibility/` |
| Antigravity | `.agents/skills/issta-reproducibility/` | `~/.gemini/config/skills/issta-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/issta/skills/issta-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/issta/skills/issta-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/issta/skills/issta-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/issta-2027/issta-2027-research-papers and to follow that page when they disagree.
