# icdar-submission

Use when auditing the ICDAR 2027 PDF and CMT entry before 5 March: 17 pages all included, LNCS format, anonymity, fixed authors, dual submission. Does not edit the manuscript.

Venue: **ICDAR** (Document analysis and recognition).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icdar-submission/` | `~/.claude/skills/icdar-submission/` |
| Codex | `.agents/skills/icdar-submission/` | `~/.agents/skills/icdar-submission/` |
| Antigravity | `.agents/skills/icdar-submission/` | `~/.gemini/config/skills/icdar-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icdar/skills/icdar-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icdar/skills/icdar-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icdar/skills/icdar-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icdar2027.org/call-for-papers and to follow that page when they disagree.
