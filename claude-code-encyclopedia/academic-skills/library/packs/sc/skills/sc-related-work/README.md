# sc-related-work

Use when positioning an SC contribution against prior HPC systems, algorithms and tools, with comparisons that name machine, scale and version, and anonymous self-citation. Does not search for you.

Venue: **SC** (High performance computing, networking, storage and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sc-related-work/` | `~/.claude/skills/sc-related-work/` |
| Codex | `.agents/skills/sc-related-work/` | `~/.agents/skills/sc-related-work/` |
| Antigravity | `.agents/skills/sc-related-work/` | `~/.gemini/config/skills/sc-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sc/skills/sc-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sc/skills/sc-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sc/skills/sc-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sc27.supercomputing.org/program/papers/ and to follow that page when they disagree.
