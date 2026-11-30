# cidr-supplementary

Use when fitting a CIDR submission into six pages including references and appendix, knowing the final version is unlimited. Decides what waits. Does not draft text.

Venue: **CIDR** (Innovative data systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cidr-supplementary/` | `~/.claude/skills/cidr-supplementary/` |
| Codex | `.agents/skills/cidr-supplementary/` | `~/.agents/skills/cidr-supplementary/` |
| Antigravity | `.agents/skills/cidr-supplementary/` | `~/.gemini/config/skills/cidr-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cidr/skills/cidr-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cidr/skills/cidr-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cidr/skills/cidr-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.cidrdb.org/cidr2027/cfp.html and to follow that page when they disagree.
