# interspeech-related-work

Use when building the references of an Interspeech paper: peer-reviewed preference, ISCA Archive DOIs, bib file checks, self-citation under double-blind. Does not summarise a literature for you.

Venue: **Interspeech** (Speech science and technology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/interspeech-related-work/` | `~/.claude/skills/interspeech-related-work/` |
| Codex | `.agents/skills/interspeech-related-work/` | `~/.agents/skills/interspeech-related-work/` |
| Antigravity | `.agents/skills/interspeech-related-work/` | `~/.gemini/config/skills/interspeech-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/interspeech/skills/interspeech-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/interspeech/skills/interspeech-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/interspeech/skills/interspeech-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://interspeech2027.org/calls/call_for_papers/ and to follow that page when they disagree.
