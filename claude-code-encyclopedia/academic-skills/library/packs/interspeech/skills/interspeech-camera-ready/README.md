# interspeech-camera-ready

Use when producing the accepted Interspeech version by 9 June 2027: de-anonymising, acknowledgements, reviewer-duty name, registration coverage, licence and preprint updates. Does not register anyone.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-camera-ready/` | `~/.claude/skills/interspeech-camera-ready/` |
| Codex | `.agents/skills/interspeech-camera-ready/` | `~/.agents/skills/interspeech-camera-ready/` |
| Antigravity | `.agents/skills/interspeech-camera-ready/` | `~/.gemini/config/skills/interspeech-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
