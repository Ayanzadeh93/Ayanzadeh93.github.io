# mobisys-review-process

Use when MobiSys early rejection, reviews, conditional acceptance, or a public review arrives. Explains each stage and what authors can still change. Does not write the rebuttal.

Venue: **MobiSys** (Mobile systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mobisys-review-process/` | `~/.claude/skills/mobisys-review-process/` |
| Codex | `.agents/skills/mobisys-review-process/` | `~/.agents/skills/mobisys-review-process/` |
| Antigravity | `.agents/skills/mobisys-review-process/` | `~/.gemini/config/skills/mobisys-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mobisys/skills/mobisys-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mobisys/skills/mobisys-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mobisys/skills/mobisys-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.sigmobile.org/mobisys/2027/call_for_papers/ and to follow that page when they disagree.
