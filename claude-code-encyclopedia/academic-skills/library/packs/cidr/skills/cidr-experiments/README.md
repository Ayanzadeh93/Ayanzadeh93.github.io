# cidr-experiments

Use when choosing the one experiment, measurement, or story that supports a CIDR argument. Favors decisive over complete and labels what is conviction. Does not build benchmarks.

Venue: **CIDR** (Innovative data systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cidr-experiments/` | `~/.claude/skills/cidr-experiments/` |
| Codex | `.agents/skills/cidr-experiments/` | `~/.agents/skills/cidr-experiments/` |
| Antigravity | `.agents/skills/cidr-experiments/` | `~/.gemini/config/skills/cidr-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cidr/skills/cidr-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cidr/skills/cidr-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cidr/skills/cidr-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.cidrdb.org/cidr2027/cfp.html and to follow that page when they disagree.
