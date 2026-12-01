# hotos-topic-selection

Use when deciding whether a systems idea is a HotOS position paper: a direction others can follow, an argument with an opponent, early enough to profit from a room. Does not draft.

Venue: **HotOS** (Computer systems, position papers).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hotos-topic-selection/` | `~/.claude/skills/hotos-topic-selection/` |
| Codex | `.agents/skills/hotos-topic-selection/` | `~/.agents/skills/hotos-topic-selection/` |
| Antigravity | `.agents/skills/hotos-topic-selection/` | `~/.gemini/config/skills/hotos-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hotos/skills/hotos-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hotos/skills/hotos-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hotos/skills/hotos-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigops.org/s/conferences/hotos/2027/cfp.html and to follow that page when they disagree.
