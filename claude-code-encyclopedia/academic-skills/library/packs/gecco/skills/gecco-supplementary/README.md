# gecco-supplementary

Use when moving proofs, full result tables, videos and parameter lists out of the 8 pages into anonymized GECCO supplementary material. Does not hide core claims there.

Venue: **GECCO** (Evolutionary computation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/gecco-supplementary/` | `~/.claude/skills/gecco-supplementary/` |
| Codex | `.agents/skills/gecco-supplementary/` | `~/.agents/skills/gecco-supplementary/` |
| Antigravity | `.agents/skills/gecco-supplementary/` | `~/.gemini/config/skills/gecco-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/gecco/skills/gecco-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/gecco/skills/gecco-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/gecco/skills/gecco-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://gecco-2027.sigevo.org/Call-for-Papers and to follow that page when they disagree.
