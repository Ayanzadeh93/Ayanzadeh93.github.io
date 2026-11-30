# imc-camera-ready

Use after IMC acceptance through shepherding: artifacts delivered, anonymity lifted, sections kept, final numbers frozen, ACM open access and publisher checks. Does not re-measure.

Venue: **IMC** (Internet and network measurement).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/imc-camera-ready/` | `~/.claude/skills/imc-camera-ready/` |
| Codex | `.agents/skills/imc-camera-ready/` | `~/.agents/skills/imc-camera-ready/` |
| Antigravity | `.agents/skills/imc-camera-ready/` | `~/.gemini/config/skills/imc-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/imc/skills/imc-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/imc/skills/imc-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/imc/skills/imc-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/imc/2027/cfp/ and to follow that page when they disagree.
