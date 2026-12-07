# aistats-reproducibility

Use when completing the AISTATS reproducibility checklist and making theory and experiments checkable: assumptions, proofs, seeds, code, data and AI-use records. Does not certify results.

Venue: **AISTATS** (Artificial intelligence and statistics).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aistats-reproducibility/` | `~/.claude/skills/aistats-reproducibility/` |
| Codex | `.agents/skills/aistats-reproducibility/` | `~/.agents/skills/aistats-reproducibility/` |
| Antigravity | `.agents/skills/aistats-reproducibility/` | `~/.gemini/config/skills/aistats-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aistats/skills/aistats-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aistats/skills/aistats-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aistats/skills/aistats-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://virtual.aistats.org/Conferences/2027/CallForPapers and to follow that page when they disagree.
