# ipdps-camera-ready

Use after IPDPS acceptance to prepare the IEEE final version with the Artifact Description appendix, de-anonymised text and complete references, plus presentation commitments. Does not file copyright.

Venue: **IPDPS** (Parallel and distributed processing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ipdps-camera-ready/` | `~/.claude/skills/ipdps-camera-ready/` |
| Codex | `.agents/skills/ipdps-camera-ready/` | `~/.agents/skills/ipdps-camera-ready/` |
| Antigravity | `.agents/skills/ipdps-camera-ready/` | `~/.gemini/config/skills/ipdps-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ipdps/skills/ipdps-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ipdps/skills/ipdps-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ipdps/skills/ipdps-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ipdps.org/ipdps2027/2027-call-for-papers.html and to follow that page when they disagree.
