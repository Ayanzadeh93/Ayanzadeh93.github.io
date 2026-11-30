# mmsys-author-response

Use when preparing the MMSys Revise and Resubmit package of revision and response. States that no rebuttal is described before decisions. Does not run experiments.

Venue: **MMSys** (Multimedia systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mmsys-author-response/` | `~/.claude/skills/mmsys-author-response/` |
| Codex | `.agents/skills/mmsys-author-response/` | `~/.agents/skills/mmsys-author-response/` |
| Antigravity | `.agents/skills/mmsys-author-response/` | `~/.gemini/config/skills/mmsys-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mmsys/skills/mmsys-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mmsys/skills/mmsys-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mmsys/skills/mmsys-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.acmmmsys.org/research-track.html and to follow that page when they disagree.
