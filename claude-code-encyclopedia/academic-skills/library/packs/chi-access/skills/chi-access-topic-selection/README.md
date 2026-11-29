# chi-access-topic-selection

Decide whether this venue is the right place, or name a better one.

Venue: **CHI accessibility** (Accessibility at CHI).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## When to ask for it

Decide whether this venue is the right place, or name a better one. Say the venue name in the request so the agent can tell this skill from the sibling-venue skill.

## Files

```
chi-access-topic-selection/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/chi-access-topic-selection/` | `~/.claude/skills/chi-access-topic-selection/` |
| Codex | `.agents/skills/chi-access-topic-selection/` | `~/.agents/skills/chi-access-topic-selection/` |
| Antigravity | `.agents/skills/chi-access-topic-selection/` | `~/.gemini/config/skills/chi-access-topic-selection/` |

Older folders some installs still read: Codex `~/.codex/skills/`, Antigravity `~/.gemini/antigravity/skills/` and `.agent/skills/`. If the skill does not appear, the folder is in the wrong place or the session was not restarted.

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/chi-access/skills/chi-access-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/chi-access/skills/chi-access-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/chi-access/skills/chi-access-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://chi.acm.org/ and to follow that page when they disagree.

A longer upstream pack already covers many of these stages for the major venues. This skill does not copy it. Upstream: https://github.com/brycewang-stanford/Awesome-Journal-Skills
