# eurosp-poster

Use when making the required poster for an accepted EuroS&P paper, or a separate poster abstract for the poster call, noting that the posted poster call still carries 2026 dates. Does not invent board sizes.

Venue: **EuroS&P** (Security and privacy).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosp-poster/` | `~/.claude/skills/eurosp-poster/` |
| Codex | `.agents/skills/eurosp-poster/` | `~/.agents/skills/eurosp-poster/` |
| Antigravity | `.agents/skills/eurosp-poster/` | `~/.gemini/config/skills/eurosp-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosp/skills/eurosp-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosp/skills/eurosp-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosp/skills/eurosp-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ieee-security.org/TC/EuroSP2027/cfp.html and to follow that page when they disagree.
