# esa-supplementary

Use when organising the ESA appendix: what stays inside the 500 counted lines, what moves out, how to mark the appendix, and what survives publication. Gives placement rules. Does not shorten for you.

Venue: **ESA** (Algorithms).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esa-supplementary/` | `~/.claude/skills/esa-supplementary/` |
| Codex | `.agents/skills/esa-supplementary/` | `~/.agents/skills/esa-supplementary/` |
| Antigravity | `.agents/skills/esa-supplementary/` | `~/.gemini/config/skills/esa-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esa/skills/esa-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esa/skills/esa-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esa/skills/esa-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://algo-conference.org/2026/esa/ and to follow that page when they disagree.
