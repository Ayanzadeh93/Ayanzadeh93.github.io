# ches-topic-selection

Use when deciding whether work on cryptographic implementations, attacks, countermeasures, or tools fits CHES, as article, SoK, or Long Paper, and in which issue. Does not draft.

Venue: **CHES** (Cryptographic hardware and embedded systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ches-topic-selection/` | `~/.claude/skills/ches-topic-selection/` |
| Codex | `.agents/skills/ches-topic-selection/` | `~/.agents/skills/ches-topic-selection/` |
| Antigravity | `.agents/skills/ches-topic-selection/` | `~/.gemini/config/skills/ches-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ches/skills/ches-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ches/skills/ches-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ches/skills/ches-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://ches.iacr.org/2027/callforpapers.php and to follow that page when they disagree.
