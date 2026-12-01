# ease-workflow

Use when planning an EASE study and paper across January, March, and June 2027, with protocol, pilot, analysis freeze, replication package, and fallback tracks. Does not write.

Venue: **EASE** (Empirical software engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ease-workflow/` | `~/.claude/skills/ease-workflow/` |
| Codex | `.agents/skills/ease-workflow/` | `~/.agents/skills/ease-workflow/` |
| Antigravity | `.agents/skills/ease-workflow/` | `~/.gemini/config/skills/ease-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ease/skills/ease-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ease/skills/ease-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ease/skills/ease-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/ease-2027/ease-2027-papers and to follow that page when they disagree.
