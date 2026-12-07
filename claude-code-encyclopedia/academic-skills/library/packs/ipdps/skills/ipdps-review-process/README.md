# ipdps-review-process

Use when interpreting IPDPS two-round decisions: early reject, rebuttal, accept, revise or reject, and what each criterion probes in a parallel computing paper. Does not reply to reviewers.

Venue: **IPDPS** (Parallel and distributed processing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ipdps-review-process/` | `~/.claude/skills/ipdps-review-process/` |
| Codex | `.agents/skills/ipdps-review-process/` | `~/.agents/skills/ipdps-review-process/` |
| Antigravity | `.agents/skills/ipdps-review-process/` | `~/.gemini/config/skills/ipdps-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ipdps/skills/ipdps-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ipdps/skills/ipdps-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ipdps/skills/ipdps-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ipdps.org/ipdps2027/2027-call-for-papers.html and to follow that page when they disagree.
