# icfp-experiments

Use when choosing ICFP evidence: proofs, laws tested, benchmarks of lazy and collected languages, ports, classroom data, and anecdotes made solid. Follows the SIGPLAN guidelines. Does not mechanize.

Venue: **ICFP** (Functional programming).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icfp-experiments/` | `~/.claude/skills/icfp-experiments/` |
| Codex | `.agents/skills/icfp-experiments/` | `~/.agents/skills/icfp-experiments/` |
| Antigravity | `.agents/skills/icfp-experiments/` | `~/.gemini/config/skills/icfp-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icfp/skills/icfp-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icfp/skills/icfp-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icfp/skills/icfp-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icfp27.sigplan.org/track/icfp-2027-icfp-papers and to follow that page when they disagree.
