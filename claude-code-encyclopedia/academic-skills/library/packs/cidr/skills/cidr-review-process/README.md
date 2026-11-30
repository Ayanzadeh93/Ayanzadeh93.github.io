# cidr-review-process

Use when a CIDR decision arrives. There is one round and no rebuttal, so it reads reviews of an argument and decides the fate of the idea. Does not write replies.

Venue: **CIDR** (Innovative data systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cidr-review-process/` | `~/.claude/skills/cidr-review-process/` |
| Codex | `.agents/skills/cidr-review-process/` | `~/.agents/skills/cidr-review-process/` |
| Antigravity | `.agents/skills/cidr-review-process/` | `~/.gemini/config/skills/cidr-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cidr/skills/cidr-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cidr/skills/cidr-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cidr/skills/cidr-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.cidrdb.org/cidr2027/cfp.html and to follow that page when they disagree.
