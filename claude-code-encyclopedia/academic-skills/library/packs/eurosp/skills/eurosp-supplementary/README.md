# eurosp-supplementary

Use when dividing EuroS&P content among the 13 body pages, appendices and an anonymous repository, knowing reviewers need not read appendices. Does not edit LaTeX.

Venue: **EuroS&P** (Security and privacy).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosp-supplementary/` | `~/.claude/skills/eurosp-supplementary/` |
| Codex | `.agents/skills/eurosp-supplementary/` | `~/.agents/skills/eurosp-supplementary/` |
| Antigravity | `.agents/skills/eurosp-supplementary/` | `~/.gemini/config/skills/eurosp-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosp/skills/eurosp-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosp/skills/eurosp-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosp/skills/eurosp-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ieee-security.org/TC/EuroSP2027/cfp.html and to follow that page when they disagree.
