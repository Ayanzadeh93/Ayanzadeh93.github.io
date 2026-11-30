# hpdc-author-response

Use when someone asks for an HPDC rebuttal. States that the venue has none, moves the answers into the paper before submission, or turns reviews into a resubmission. Does not contact reviewers.

Venue: **HPDC** (High-performance distributed computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hpdc-author-response/` | `~/.claude/skills/hpdc-author-response/` |
| Codex | `.agents/skills/hpdc-author-response/` | `~/.agents/skills/hpdc-author-response/` |
| Antigravity | `.agents/skills/hpdc-author-response/` | `~/.gemini/config/skills/hpdc-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hpdc/skills/hpdc-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hpdc/skills/hpdc-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hpdc/skills/hpdc-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://hpdc.sci.utah.edu/2027/calls-cfp.html and to follow that page when they disagree.
