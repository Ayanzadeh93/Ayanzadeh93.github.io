# esa-review-process

Use when you want to understand how ESA judges submissions, what single-blind review and appendix discretion mean, which outcomes are possible and how to read reviews. Explains from the call. Does not predict scores.

Venue: **ESA** (Algorithms).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esa-review-process/` | `~/.claude/skills/esa-review-process/` |
| Codex | `.agents/skills/esa-review-process/` | `~/.agents/skills/esa-review-process/` |
| Antigravity | `.agents/skills/esa-review-process/` | `~/.gemini/config/skills/esa-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esa/skills/esa-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esa/skills/esa-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esa/skills/esa-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://algo-conference.org/2026/esa/ and to follow that page when they disagree.
