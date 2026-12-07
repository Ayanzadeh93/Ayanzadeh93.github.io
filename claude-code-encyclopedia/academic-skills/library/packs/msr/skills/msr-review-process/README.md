# msr-review-process

Use when predicting or reading MSR reviews: Junior PC involvement, criteria per track, early rejection, response and outcomes including registered report decisions. Does not estimate acceptance rates.

Venue: **MSR** (Mining software repositories).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/msr-review-process/` | `~/.claude/skills/msr-review-process/` |
| Codex | `.agents/skills/msr-review-process/` | `~/.agents/skills/msr-review-process/` |
| Antigravity | `.agents/skills/msr-review-process/` | `~/.gemini/config/skills/msr-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/msr/skills/msr-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/msr/skills/msr-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/msr/skills/msr-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.msrconf.org/track/msr-2027-technical-papers and to follow that page when they disagree.
