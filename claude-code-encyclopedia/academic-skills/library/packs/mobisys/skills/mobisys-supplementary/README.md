# mobisys-supplementary

Use when deciding what belongs in the 12 MobiSys pages and what in the unlimited appendix that reviewers may ignore. Covers videos and earlier-review summaries. Does not write content.

Venue: **MobiSys** (Mobile systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mobisys-supplementary/` | `~/.claude/skills/mobisys-supplementary/` |
| Codex | `.agents/skills/mobisys-supplementary/` | `~/.agents/skills/mobisys-supplementary/` |
| Antigravity | `.agents/skills/mobisys-supplementary/` | `~/.gemini/config/skills/mobisys-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mobisys/skills/mobisys-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mobisys/skills/mobisys-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mobisys/skills/mobisys-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.sigmobile.org/mobisys/2027/call_for_papers/ and to follow that page when they disagree.
