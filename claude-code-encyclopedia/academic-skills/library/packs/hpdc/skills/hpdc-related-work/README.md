# hpdc-related-work

Use when writing HPDC prior-work comparison and handling your own earlier papers under dual-anonymous review. Covers arXiv, workshop versions, and tools everyone knows. Does not plan experiments.

Venue: **HPDC** (High-performance distributed computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hpdc-related-work/` | `~/.claude/skills/hpdc-related-work/` |
| Codex | `.agents/skills/hpdc-related-work/` | `~/.agents/skills/hpdc-related-work/` |
| Antigravity | `.agents/skills/hpdc-related-work/` | `~/.gemini/config/skills/hpdc-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hpdc/skills/hpdc-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hpdc/skills/hpdc-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hpdc/skills/hpdc-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://hpdc.sci.utah.edu/2027/calls-cfp.html and to follow that page when they disagree.
