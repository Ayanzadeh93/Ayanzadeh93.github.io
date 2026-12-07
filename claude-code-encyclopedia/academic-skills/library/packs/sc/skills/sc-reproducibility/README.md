# sc-reproducibility

Use when capturing the environment, job scripts, inputs and run logs behind an SC paper so the AD appendix can be answered truthfully weeks after submission. Does not fill the form.

Venue: **SC** (High performance computing, networking, storage and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sc-reproducibility/` | `~/.claude/skills/sc-reproducibility/` |
| Codex | `.agents/skills/sc-reproducibility/` | `~/.agents/skills/sc-reproducibility/` |
| Antigravity | `.agents/skills/sc-reproducibility/` | `~/.gemini/config/skills/sc-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sc/skills/sc-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sc/skills/sc-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sc/skills/sc-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sc27.supercomputing.org/program/papers/ and to follow that page when they disagree.
