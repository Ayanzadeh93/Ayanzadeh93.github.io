# uai-camera-ready

Use after UAI acceptance. Applies the 9-page final version, three required files, the accepted class option, and PMLR licence. Keeps title and authors as submitted. Does not add claims.

Venue: **UAI** (Uncertainty in artificial intelligence).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/uai-camera-ready/` | `~/.claude/skills/uai-camera-ready/` |
| Codex | `.agents/skills/uai-camera-ready/` | `~/.agents/skills/uai-camera-ready/` |
| Antigravity | `.agents/skills/uai-camera-ready/` | `~/.gemini/config/skills/uai-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/uai/skills/uai-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/uai/skills/uai-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/uai/skills/uai-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://auai.org/uai2026/call_for_papers and to follow that page when they disagree.
