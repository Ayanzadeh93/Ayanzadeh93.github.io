# issta-review-process

Use when ISSTA early rejects, reviews, or a major revision contract arrive. Reads criteria by type, estimates four weeks, and chooses the next venue. Does not write answers.

Venue: **ISSTA** (Software testing and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/issta-review-process/` | `~/.claude/skills/issta-review-process/` |
| Codex | `.agents/skills/issta-review-process/` | `~/.agents/skills/issta-review-process/` |
| Antigravity | `.agents/skills/issta-review-process/` | `~/.gemini/config/skills/issta-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/issta/skills/issta-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/issta/skills/issta-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/issta/skills/issta-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/issta-2027/issta-2027-research-papers and to follow that page when they disagree.
