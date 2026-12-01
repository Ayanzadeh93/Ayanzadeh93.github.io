# ccc-camera-ready

Use after CCC acceptance: the LIPIcs version due 30 May, proofs in or linked, AI statement, CC BY, author list, student and journal invitations. Does not extend.

Venue: **CCC** (Computational complexity).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ccc-camera-ready/` | `~/.claude/skills/ccc-camera-ready/` |
| Codex | `.agents/skills/ccc-camera-ready/` | `~/.agents/skills/ccc-camera-ready/` |
| Antigravity | `.agents/skills/ccc-camera-ready/` | `~/.gemini/config/skills/ccc-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ccc/skills/ccc-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ccc/skills/ccc-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ccc/skills/ccc-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://computationalcomplexity.org/Archive/2027/cfp.html and to follow that page when they disagree.
