# conext-related-work

Use when comparing with prior networking work for CoNEXT and preparing references that will be machine-checked. Covers refutations and self-citation. Does not choose experiments.

Venue: **CoNEXT** (Networking).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/conext-related-work/` | `~/.claude/skills/conext-related-work/` |
| Codex | `.agents/skills/conext-related-work/` | `~/.agents/skills/conext-related-work/` |
| Antigravity | `.agents/skills/conext-related-work/` | `~/.gemini/config/skills/conext-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/conext/skills/conext-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/conext/skills/conext-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/conext/skills/conext-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/co-next/2027/#!/cfp and to follow that page when they disagree.
