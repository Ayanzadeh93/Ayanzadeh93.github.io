# hpdc-writing-style

Use when drafting or revising HPDC prose, above all the first two pages that may be read alone. Builds the six-part introduction and the relevance item. Does not run the format checks.

Venue: **HPDC** (High-performance distributed computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hpdc-writing-style/` | `~/.claude/skills/hpdc-writing-style/` |
| Codex | `.agents/skills/hpdc-writing-style/` | `~/.agents/skills/hpdc-writing-style/` |
| Antigravity | `.agents/skills/hpdc-writing-style/` | `~/.gemini/config/skills/hpdc-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hpdc/skills/hpdc-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hpdc/skills/hpdc-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hpdc/skills/hpdc-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://hpdc.sci.utah.edu/2027/calls-cfp.html and to follow that page when they disagree.
