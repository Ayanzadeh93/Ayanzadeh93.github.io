# interspeech-writing-style

Use when writing or tightening an Interspeech paper in four or eight pages: abstract, claim wording, figure choices, speech terminology and what to cut. Does not check format compliance or run experiments.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-writing-style/` | `~/.claude/skills/interspeech-writing-style/` |
| Codex | `.agents/skills/interspeech-writing-style/` | `~/.agents/skills/interspeech-writing-style/` |
| Antigravity | `.agents/skills/interspeech-writing-style/` | `~/.gemini/config/skills/interspeech-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
