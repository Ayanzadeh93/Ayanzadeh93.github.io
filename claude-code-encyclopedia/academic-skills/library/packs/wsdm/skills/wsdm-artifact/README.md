# wsdm-artifact

Use when sharing code and data for WSDM, anonymously in review and openly afterward. Covers logs, crawls, model outputs, and licences. Does not validate claims.

Venue: **WSDM** (Web search and data mining).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/wsdm-artifact/` | `~/.claude/skills/wsdm-artifact/` |
| Codex | `.agents/skills/wsdm-artifact/` | `~/.agents/skills/wsdm-artifact/` |
| Antigravity | `.agents/skills/wsdm-artifact/` | `~/.gemini/config/skills/wsdm-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/wsdm/skills/wsdm-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/wsdm/skills/wsdm-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/wsdm/skills/wsdm-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.wsdm-conference.org/2027/cffp.html and to follow that page when they disagree.
