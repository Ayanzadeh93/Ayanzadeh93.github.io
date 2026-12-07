# eurosp-artifact

Use when packaging exploits, defences, datasets or tools behind a EuroS&P paper for safe review and later open release. Does not assume an artifact evaluation committee or badge.

Venue: **EuroS&P** (Security and privacy).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosp-artifact/` | `~/.claude/skills/eurosp-artifact/` |
| Codex | `.agents/skills/eurosp-artifact/` | `~/.agents/skills/eurosp-artifact/` |
| Antigravity | `.agents/skills/eurosp-artifact/` | `~/.gemini/config/skills/eurosp-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosp/skills/eurosp-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosp/skills/eurosp-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosp/skills/eurosp-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ieee-security.org/TC/EuroSP2027/cfp.html and to follow that page when they disagree.
