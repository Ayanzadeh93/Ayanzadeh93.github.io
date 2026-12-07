# interspeech-submission

Use when auditing the final Interspeech PDF, bib file and CMT entry: page limits, disclosure section, anonymity, paper kit and author list. Does not edit the paper for you.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-submission/` | `~/.claude/skills/interspeech-submission/` |
| Codex | `.agents/skills/interspeech-submission/` | `~/.agents/skills/interspeech-submission/` |
| Antigravity | `.agents/skills/interspeech-submission/` | `~/.gemini/config/skills/interspeech-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
