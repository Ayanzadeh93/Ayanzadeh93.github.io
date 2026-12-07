# interspeech-reproducibility

Use when making an Interspeech result repeatable: data description, splits, configurations, compute, versions and ethics notes inside a tight page limit. Does not package code for release.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-reproducibility/` | `~/.claude/skills/interspeech-reproducibility/` |
| Codex | `.agents/skills/interspeech-reproducibility/` | `~/.agents/skills/interspeech-reproducibility/` |
| Antigravity | `.agents/skills/interspeech-reproducibility/` | `~/.gemini/config/skills/interspeech-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
