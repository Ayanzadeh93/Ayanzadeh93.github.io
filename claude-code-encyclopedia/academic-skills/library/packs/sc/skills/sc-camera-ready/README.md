# sc-camera-ready

Use after an SC acceptance to produce the final paper by 30 August 2027: de-anonymise, apply shepherd changes, align the AD with the artifact DOI and confirm in-person presentation. Does not decide badges.

Venue: **SC** (High performance computing, networking, storage and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sc-camera-ready/` | `~/.claude/skills/sc-camera-ready/` |
| Codex | `.agents/skills/sc-camera-ready/` | `~/.agents/skills/sc-camera-ready/` |
| Antigravity | `.agents/skills/sc-camera-ready/` | `~/.gemini/config/skills/sc-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sc/skills/sc-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sc/skills/sc-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sc/skills/sc-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sc27.supercomputing.org/program/papers/ and to follow that page when they disagree.
