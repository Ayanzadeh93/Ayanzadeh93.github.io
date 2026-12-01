# ccc-reproducibility

Use when keeping theorem versions, parameter tables, proofs' dependency graph, computer checks, and the AI log for a CCC paper through interviews and journal version. Does not publish.

Venue: **CCC** (Computational complexity).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ccc-reproducibility/` | `~/.claude/skills/ccc-reproducibility/` |
| Codex | `.agents/skills/ccc-reproducibility/` | `~/.agents/skills/ccc-reproducibility/` |
| Antigravity | `.agents/skills/ccc-reproducibility/` | `~/.gemini/config/skills/ccc-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ccc/skills/ccc-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ccc/skills/ccc-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ccc/skills/ccc-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://computationalcomplexity.org/Archive/2027/cfp.html and to follow that page when they disagree.
