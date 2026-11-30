# cidr-workflow

Use when planning a CIDR submission: one August deadline, no rebuttal, an open-length final version, and early registration. Keeps co-authors' single slots safe. Does not write.

Venue: **CIDR** (Innovative data systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cidr-workflow/` | `~/.claude/skills/cidr-workflow/` |
| Codex | `.agents/skills/cidr-workflow/` | `~/.agents/skills/cidr-workflow/` |
| Antigravity | `.agents/skills/cidr-workflow/` | `~/.gemini/config/skills/cidr-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cidr/skills/cidr-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cidr/skills/cidr-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cidr/skills/cidr-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.cidrdb.org/cidr2027/cfp.html and to follow that page when they disagree.
