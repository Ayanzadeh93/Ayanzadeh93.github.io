# re-writing-style

Use when writing RE paper prose: the 200 word structured abstract, a running requirement example, defined terms, and text a general requirements audience can follow. Does not check format.

Venue: **RE** (Requirements engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/re-writing-style/` | `~/.claude/skills/re-writing-style/` |
| Codex | `.agents/skills/re-writing-style/` | `~/.agents/skills/re-writing-style/` |
| Antigravity | `.agents/skills/re-writing-style/` | `~/.gemini/config/skills/re-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/re/skills/re-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/re/skills/re-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/re/skills/re-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/RE-2027/RE-2027-papers and to follow that page when they disagree.
