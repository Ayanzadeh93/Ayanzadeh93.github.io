# hpdc-review-process

Use when HPDC reviews or a decision arrive. Explains screening and the absence of rebuttal, and turns reviews into a decision about the next venue. Does not draft messages to reviewers.

Venue: **HPDC** (High-performance distributed computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hpdc-review-process/` | `~/.claude/skills/hpdc-review-process/` |
| Codex | `.agents/skills/hpdc-review-process/` | `~/.agents/skills/hpdc-review-process/` |
| Antigravity | `.agents/skills/hpdc-review-process/` | `~/.gemini/config/skills/hpdc-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hpdc/skills/hpdc-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hpdc/skills/hpdc-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hpdc/skills/hpdc-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://hpdc.sci.utah.edu/2027/calls-cfp.html and to follow that page when they disagree.
