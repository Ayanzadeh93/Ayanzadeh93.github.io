# eurosp-topic-selection

Use when weighing whether a security or privacy paper or SoK suits EuroS&P rather than IEEE S&P, USENIX Security, CCS, NDSS, CSF or PETS, or belongs in its poster track. Does not draft the paper.

Venue: **EuroS&P** (Security and privacy).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosp-topic-selection/` | `~/.claude/skills/eurosp-topic-selection/` |
| Codex | `.agents/skills/eurosp-topic-selection/` | `~/.agents/skills/eurosp-topic-selection/` |
| Antigravity | `.agents/skills/eurosp-topic-selection/` | `~/.gemini/config/skills/eurosp-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosp/skills/eurosp-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosp/skills/eurosp-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosp/skills/eurosp-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ieee-security.org/TC/EuroSP2027/cfp.html and to follow that page when they disagree.
