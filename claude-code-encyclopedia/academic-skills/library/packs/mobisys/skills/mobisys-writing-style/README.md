# mobisys-writing-style

Use when drafting or revising MobiSys prose, for a full paper or an Emerging Ideas paper. Opens with a person and a device, writes with authors visible, and marks generated text. Does not check format.

Venue: **MobiSys** (Mobile systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mobisys-writing-style/` | `~/.claude/skills/mobisys-writing-style/` |
| Codex | `.agents/skills/mobisys-writing-style/` | `~/.agents/skills/mobisys-writing-style/` |
| Antigravity | `.agents/skills/mobisys-writing-style/` | `~/.gemini/config/skills/mobisys-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mobisys/skills/mobisys-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mobisys/skills/mobisys-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mobisys/skills/mobisys-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.sigmobile.org/mobisys/2027/call_for_papers/ and to follow that page when they disagree.
