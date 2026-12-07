# re-workflow

Use when planning an RE'27 research submission from the 22 February abstract to the 14 June camera-ready, including artifact timing. Does not write the paper.

Venue: **RE** (Requirements engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/re-workflow/` | `~/.claude/skills/re-workflow/` |
| Codex | `.agents/skills/re-workflow/` | `~/.agents/skills/re-workflow/` |
| Antigravity | `.agents/skills/re-workflow/` | `~/.gemini/config/skills/re-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/re/skills/re-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/re/skills/re-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/re/skills/re-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/RE-2027/RE-2027-papers and to follow that page when they disagree.
