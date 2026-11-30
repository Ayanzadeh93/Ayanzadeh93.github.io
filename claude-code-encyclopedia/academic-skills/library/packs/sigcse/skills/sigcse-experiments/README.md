# sigcse-experiments

Use when designing or auditing evidence for a SIGCSE paper: comparisons in real courses, qualitative rigour, formative data for tools, and argument for positions. Does not judge the track.

Venue: **SIGCSE** (Computing education).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigcse-experiments/` | `~/.claude/skills/sigcse-experiments/` |
| Codex | `.agents/skills/sigcse-experiments/` | `~/.agents/skills/sigcse-experiments/` |
| Antigravity | `.agents/skills/sigcse-experiments/` | `~/.gemini/config/skills/sigcse-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigcse/skills/sigcse-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigcse/skills/sigcse-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigcse/skills/sigcse-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1 and to follow that page when they disagree.
