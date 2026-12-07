# icpc-writing-style

Use when drafting or tightening an ICPC paper so the comprehension question, constructs, tasks and effect sizes are legible to software engineering reviewers. Does not run analyses or check format.

Venue: **ICPC** (Program comprehension).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icpc-writing-style/` | `~/.claude/skills/icpc-writing-style/` |
| Codex | `.agents/skills/icpc-writing-style/` | `~/.agents/skills/icpc-writing-style/` |
| Antigravity | `.agents/skills/icpc-writing-style/` | `~/.gemini/config/skills/icpc-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icpc/skills/icpc-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icpc/skills/icpc-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icpc/skills/icpc-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track and to follow that page when they disagree.
