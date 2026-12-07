# sc-oral

Use when building and rehearsing an SC paper talk for the Denver sessions: one bottleneck, one mechanism, scaling evidence and honest limits in a large theater room. Does not set slot length.

Venue: **SC** (High performance computing, networking, storage and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sc-oral/` | `~/.claude/skills/sc-oral/` |
| Codex | `.agents/skills/sc-oral/` | `~/.agents/skills/sc-oral/` |
| Antigravity | `.agents/skills/sc-oral/` | `~/.gemini/config/skills/sc-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sc/skills/sc-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sc/skills/sc-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sc/skills/sc-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sc27.supercomputing.org/program/papers/ and to follow that page when they disagree.
