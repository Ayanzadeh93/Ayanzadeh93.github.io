# ccc-oral

Use when preparing the CCC talk of 15 to 45 minutes, allotted by the committee, for complexity theorists in Seattle. Proves the smallest case and shows the obstacle. Does not shorten the paper.

Venue: **CCC** (Computational complexity).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ccc-oral/` | `~/.claude/skills/ccc-oral/` |
| Codex | `.agents/skills/ccc-oral/` | `~/.agents/skills/ccc-oral/` |
| Antigravity | `.agents/skills/ccc-oral/` | `~/.gemini/config/skills/ccc-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ccc/skills/ccc-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ccc/skills/ccc-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ccc/skills/ccc-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://computationalcomplexity.org/Archive/2027/cfp.html and to follow that page when they disagree.
