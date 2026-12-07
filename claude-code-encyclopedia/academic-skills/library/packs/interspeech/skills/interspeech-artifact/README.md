# interspeech-artifact

Use when planning code, model, data or demo release around an Interspeech paper, including anonymity during review and licence choices afterwards. Does not submit to an artifact evaluation, as none was found.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-artifact/` | `~/.claude/skills/interspeech-artifact/` |
| Codex | `.agents/skills/interspeech-artifact/` | `~/.agents/skills/interspeech-artifact/` |
| Antigravity | `.agents/skills/interspeech-artifact/` | `~/.gemini/config/skills/interspeech-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
