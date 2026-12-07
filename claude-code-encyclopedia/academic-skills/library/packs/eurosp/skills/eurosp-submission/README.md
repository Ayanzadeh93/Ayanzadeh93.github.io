# eurosp-submission

Use when auditing a EuroS&P PDF and submission record: 13 body pages, A4 and the supplied template, anonymity, harms section, AI acknowledgment, conflicts, seven paper cap and overlap. Does not edit.

Venue: **EuroS&P** (Security and privacy).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosp-submission/` | `~/.claude/skills/eurosp-submission/` |
| Codex | `.agents/skills/eurosp-submission/` | `~/.agents/skills/eurosp-submission/` |
| Antigravity | `.agents/skills/eurosp-submission/` | `~/.gemini/config/skills/eurosp-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosp/skills/eurosp-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosp/skills/eurosp-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosp/skills/eurosp-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ieee-security.org/TC/EuroSP2027/cfp.html and to follow that page when they disagree.
