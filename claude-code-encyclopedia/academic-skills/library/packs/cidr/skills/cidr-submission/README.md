# cidr-submission

Use when auditing a CIDR PDF or demo video before upload. Checks names present, six pages with references and appendix, sigconf, and one submission per person. Does not refine the argument.

Venue: **CIDR** (Innovative data systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cidr-submission/` | `~/.claude/skills/cidr-submission/` |
| Codex | `.agents/skills/cidr-submission/` | `~/.agents/skills/cidr-submission/` |
| Antigravity | `.agents/skills/cidr-submission/` | `~/.gemini/config/skills/cidr-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cidr/skills/cidr-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cidr/skills/cidr-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cidr/skills/cidr-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.cidrdb.org/cidr2027/cfp.html and to follow that page when they disagree.
