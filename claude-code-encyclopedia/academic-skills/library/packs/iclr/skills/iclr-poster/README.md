# iclr-poster

Lay out this venue's poster after the live board size is confirmed.

Venue: **ICLR** (Machine learning).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## When to ask for it

Lay out this venue's poster after the live board size is confirmed. Say the venue name in the request so the agent can tell this skill from the sibling-venue skill.

## Files

```
iclr-poster/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/iclr-poster/` | `~/.claude/skills/iclr-poster/` |
| Codex | `.agents/skills/iclr-poster/` | `~/.agents/skills/iclr-poster/` |
| Antigravity | `.agents/skills/iclr-poster/` | `~/.gemini/config/skills/iclr-poster/` |

Older folders some installs still read: Codex `~/.codex/skills/`, Antigravity `~/.gemini/antigravity/skills/` and `.agent/skills/`. If the skill does not appear, the folder is in the wrong place or the session was not restarted.

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills
cp -R packs/*/iclr-poster ~/.claude/skills/iclr-poster

# Codex, personal install
mkdir -p ~/.agents/skills
cp -R packs/*/iclr-poster ~/.agents/skills/iclr-poster

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills
cp -R packs/*/iclr-poster ~/.gemini/config/skills/iclr-poster
```

Run the copy from the repository root. The `packs/*/` glob matches the one venue folder that contains this skill.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://iclr.cc/Conferences/2026/AuthorGuide and to follow that page when they disagree.

A longer upstream pack already covers many of these stages for the major venues. This skill does not copy it. Upstream: https://github.com/brycewang-stanford/Awesome-Journal-Skills
