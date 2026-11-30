# icfp-supplementary

Use when deciding what an ICFP paper keeps within 25 or 12 pages, what goes to the marked appendix, and what to upload as anonymous supplement, including mandatory proof scripts. Does not prove.

Venue: **ICFP** (Functional programming).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icfp-supplementary/` | `~/.claude/skills/icfp-supplementary/` |
| Codex | `.agents/skills/icfp-supplementary/` | `~/.agents/skills/icfp-supplementary/` |
| Antigravity | `.agents/skills/icfp-supplementary/` | `~/.gemini/config/skills/icfp-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icfp/skills/icfp-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icfp/skills/icfp-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icfp/skills/icfp-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icfp27.sigplan.org/track/icfp-2027-icfp-papers and to follow that page when they disagree.
