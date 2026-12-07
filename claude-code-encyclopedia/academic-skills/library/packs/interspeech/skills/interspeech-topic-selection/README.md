# interspeech-topic-selection

Use when deciding whether a speech result suits Interspeech 2027, and whether it should be a regular paper, a long paper, a Show and Tell demo, or go to ICASSP, ACL or a journal. Does not write the paper.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-topic-selection/` | `~/.claude/skills/interspeech-topic-selection/` |
| Codex | `.agents/skills/interspeech-topic-selection/` | `~/.agents/skills/interspeech-topic-selection/` |
| Antigravity | `.agents/skills/interspeech-topic-selection/` | `~/.gemini/config/skills/interspeech-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
