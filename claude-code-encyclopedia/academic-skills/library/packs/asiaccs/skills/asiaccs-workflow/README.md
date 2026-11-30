# asiaccs-workflow

Use when planning an AsiaCCS submission to a round with no abstract deadline, from disclosure and ORCIDs to shepherding. Orders what cannot be rushed. Does not write sections.

Venue: **AsiaCCS** (Computer and communications security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/asiaccs-workflow/` | `~/.claude/skills/asiaccs-workflow/` |
| Codex | `.agents/skills/asiaccs-workflow/` | `~/.agents/skills/asiaccs-workflow/` |
| Antigravity | `.agents/skills/asiaccs-workflow/` | `~/.gemini/config/skills/asiaccs-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/asiaccs/skills/asiaccs-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/asiaccs/skills/asiaccs-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/asiaccs/skills/asiaccs-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://asiaccs2027.cityu.edu.mo/call-for-papers/ and to follow that page when they disagree.
