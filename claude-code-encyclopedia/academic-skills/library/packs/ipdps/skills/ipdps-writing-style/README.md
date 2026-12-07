# ipdps-writing-style

Use when writing or revising IPDPS prose so the five contribution aspects in the call are visible: motivation, limits of prior work, insights, methodology and own limitations. Does not check format.

Venue: **IPDPS** (Parallel and distributed processing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ipdps-writing-style/` | `~/.claude/skills/ipdps-writing-style/` |
| Codex | `.agents/skills/ipdps-writing-style/` | `~/.agents/skills/ipdps-writing-style/` |
| Antigravity | `.agents/skills/ipdps-writing-style/` | `~/.gemini/config/skills/ipdps-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ipdps/skills/ipdps-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ipdps/skills/ipdps-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ipdps/skills/ipdps-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ipdps.org/ipdps2027/2027-call-for-papers.html and to follow that page when they disagree.
