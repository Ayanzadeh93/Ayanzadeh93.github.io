# icfp-camera-ready

Use after final ICFP acceptance: PACMPL version at 27 or 14 pages, names, AI Use kept, seals, axioms, open access, and SIGPLAN funding. Does not extend results.

Venue: **ICFP** (Functional programming).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icfp-camera-ready/` | `~/.claude/skills/icfp-camera-ready/` |
| Codex | `.agents/skills/icfp-camera-ready/` | `~/.agents/skills/icfp-camera-ready/` |
| Antigravity | `.agents/skills/icfp-camera-ready/` | `~/.gemini/config/skills/icfp-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icfp/skills/icfp-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icfp/skills/icfp-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icfp/skills/icfp-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icfp27.sigplan.org/track/icfp-2027-icfp-papers and to follow that page when they disagree.
