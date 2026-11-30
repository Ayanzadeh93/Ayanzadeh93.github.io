# acsac-related-work

Use when comparing ACSAC work with research, products, and practice, including R+R originals. Judges by deployability as well as effect. Does not evaluate.

Venue: **ACSAC** (Applied computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/acsac-related-work/` | `~/.claude/skills/acsac-related-work/` |
| Codex | `.agents/skills/acsac-related-work/` | `~/.agents/skills/acsac-related-work/` |
| Antigravity | `.agents/skills/acsac-related-work/` | `~/.gemini/config/skills/acsac-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/acsac/skills/acsac-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/acsac/skills/acsac-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/acsac/skills/acsac-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.acsac.org/2026/submissions/papers/ and to follow that page when they disagree.
