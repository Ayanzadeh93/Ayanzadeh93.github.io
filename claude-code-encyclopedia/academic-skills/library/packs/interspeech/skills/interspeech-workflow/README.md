# interspeech-workflow

Use when scheduling work toward the Interspeech 2027 deadlines of 9 February, 16 February, the April rebuttal and 9 June camera-ready, including reviewer duty and first-author limits. Does not draft text.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-workflow/` | `~/.claude/skills/interspeech-workflow/` |
| Codex | `.agents/skills/interspeech-workflow/` | `~/.agents/skills/interspeech-workflow/` |
| Antigravity | `.agents/skills/interspeech-workflow/` | `~/.gemini/config/skills/interspeech-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
