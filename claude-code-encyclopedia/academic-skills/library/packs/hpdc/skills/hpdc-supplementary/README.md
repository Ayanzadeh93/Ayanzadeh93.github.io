# hpdc-supplementary

Use when deciding what stays in the 11 HPDC pages and what may go into the two-page artifact description. Covers the first-two-pages rule. Does not build the artifact.

Venue: **HPDC** (High-performance distributed computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hpdc-supplementary/` | `~/.claude/skills/hpdc-supplementary/` |
| Codex | `.agents/skills/hpdc-supplementary/` | `~/.agents/skills/hpdc-supplementary/` |
| Antigravity | `.agents/skills/hpdc-supplementary/` | `~/.gemini/config/skills/hpdc-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hpdc/skills/hpdc-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hpdc/skills/hpdc-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hpdc/skills/hpdc-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://hpdc.sci.utah.edu/2027/calls-cfp.html and to follow that page when they disagree.
