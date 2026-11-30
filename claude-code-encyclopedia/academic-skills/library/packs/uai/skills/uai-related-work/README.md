# uai-related-work

Use when placing a UAI paper among AI, statistics, econometrics, and decision theory, citing all directly relevant work and staying anonymous. Compares by assumptions. Does not prove anything.

Venue: **UAI** (Uncertainty in artificial intelligence).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/uai-related-work/` | `~/.claude/skills/uai-related-work/` |
| Codex | `.agents/skills/uai-related-work/` | `~/.agents/skills/uai-related-work/` |
| Antigravity | `.agents/skills/uai-related-work/` | `~/.gemini/config/skills/uai-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/uai/skills/uai-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/uai/skills/uai-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/uai/skills/uai-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://auai.org/uai2026/call_for_papers and to follow that page when they disagree.
