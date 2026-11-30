# icfp-submission

Use when auditing an ICFP PDF and HotCRP entry: category mark, 25 or 12 pages, acmsmall with numeric citations, AI Use, scripts, reserve reviewer, double-blind. Does not edit.

Venue: **ICFP** (Functional programming).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icfp-submission/` | `~/.claude/skills/icfp-submission/` |
| Codex | `.agents/skills/icfp-submission/` | `~/.agents/skills/icfp-submission/` |
| Antigravity | `.agents/skills/icfp-submission/` | `~/.gemini/config/skills/icfp-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icfp/skills/icfp-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icfp/skills/icfp-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icfp/skills/icfp-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icfp27.sigplan.org/track/icfp-2027-icfp-papers and to follow that page when they disagree.
