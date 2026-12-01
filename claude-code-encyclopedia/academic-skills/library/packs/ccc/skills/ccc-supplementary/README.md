# ccc-supplementary

Use when dividing a CCC submission into ten pages that must be read and an unlimited rest with all proofs, AI statement, and figures, in the required format. Does not write.

Venue: **CCC** (Computational complexity).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ccc-supplementary/` | `~/.claude/skills/ccc-supplementary/` |
| Codex | `.agents/skills/ccc-supplementary/` | `~/.agents/skills/ccc-supplementary/` |
| Antigravity | `.agents/skills/ccc-supplementary/` | `~/.gemini/config/skills/ccc-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ccc/skills/ccc-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ccc/skills/ccc-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ccc/skills/ccc-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://computationalcomplexity.org/Archive/2027/cfp.html and to follow that page when they disagree.
