# interspeech-author-response

Use when drafting an Interspeech rebuttal during 13 to 20 April 2027: triage concerns, answer with evidence, stay anonymous, avoid promises the camera-ready cannot hold. Does not submit it.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-author-response/` | `~/.claude/skills/interspeech-author-response/` |
| Codex | `.agents/skills/interspeech-author-response/` | `~/.agents/skills/interspeech-author-response/` |
| Antigravity | `.agents/skills/interspeech-author-response/` | `~/.gemini/config/skills/interspeech-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
