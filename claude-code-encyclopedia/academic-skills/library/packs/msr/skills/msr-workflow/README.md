# msr-workflow

Use when scheduling work around MSR 2027 dates, including the December author response and the tracks still open, or planning the collection-to-submission pipeline for a later cycle. Does not write text.

Venue: **MSR** (Mining software repositories).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/msr-workflow/` | `~/.claude/skills/msr-workflow/` |
| Codex | `.agents/skills/msr-workflow/` | `~/.agents/skills/msr-workflow/` |
| Antigravity | `.agents/skills/msr-workflow/` | `~/.gemini/config/skills/msr-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/msr/skills/msr-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/msr/skills/msr-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/msr/skills/msr-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.msrconf.org/track/msr-2027-technical-papers and to follow that page when they disagree.
