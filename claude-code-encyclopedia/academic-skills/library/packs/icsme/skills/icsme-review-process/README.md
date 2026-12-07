# icsme-review-process

Use when explaining how ICSME 2027 reviews a research paper, what early Accept, early Reject and Response Recommended mean, and what reviewers weigh. Does not write responses.

Venue: **ICSME** (Software maintenance and evolution).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icsme-review-process/` | `~/.claude/skills/icsme-review-process/` |
| Codex | `.agents/skills/icsme-review-process/` | `~/.agents/skills/icsme-review-process/` |
| Antigravity | `.agents/skills/icsme-review-process/` | `~/.gemini/config/skills/icsme-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icsme/skills/icsme-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icsme/skills/icsme-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icsme/skills/icsme-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icsme-2027/icsme-2027-papers and to follow that page when they disagree.
