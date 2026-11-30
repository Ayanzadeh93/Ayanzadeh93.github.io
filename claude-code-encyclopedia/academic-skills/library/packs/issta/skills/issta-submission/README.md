# issta-submission

Use when auditing an ISSTA PDF and HotCRP form: 18 pages, acmsmall, Data Availability before references, title marks, frozen metadata, double-anonymous, policy boxes, 7 per author. Does not edit.

Venue: **ISSTA** (Software testing and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/issta-submission/` | `~/.claude/skills/issta-submission/` |
| Codex | `.agents/skills/issta-submission/` | `~/.agents/skills/issta-submission/` |
| Antigravity | `.agents/skills/issta-submission/` | `~/.gemini/config/skills/issta-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/issta/skills/issta-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/issta/skills/issta-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/issta/skills/issta-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/issta-2027/issta-2027-research-papers and to follow that page when they disagree.
