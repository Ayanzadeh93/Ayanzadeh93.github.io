# gecco-author-response

Use when a GECCO author wants to answer reviews: the 2027 call describes no rebuttal, so this plans legitimate follow-up, camera-ready fixes or resubmission. Does not invent a response phase.

Venue: **GECCO** (Evolutionary computation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/gecco-author-response/` | `~/.claude/skills/gecco-author-response/` |
| Codex | `.agents/skills/gecco-author-response/` | `~/.agents/skills/gecco-author-response/` |
| Antigravity | `.agents/skills/gecco-author-response/` | `~/.gemini/config/skills/gecco-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/gecco/skills/gecco-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/gecco/skills/gecco-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/gecco/skills/gecco-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://gecco-2027.sigevo.org/Call-for-Papers and to follow that page when they disagree.
