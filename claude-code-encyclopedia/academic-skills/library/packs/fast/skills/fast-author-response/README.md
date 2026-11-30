# fast-author-response

Use when writing the FAST response of at most 1000 words, enforced as a hard limit. Allows corrections, answers, clarifications, and requested data. Does not add unrequested work.

Venue: **FAST** (File and storage systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fast-author-response/` | `~/.claude/skills/fast-author-response/` |
| Codex | `.agents/skills/fast-author-response/` | `~/.agents/skills/fast-author-response/` |
| Antigravity | `.agents/skills/fast-author-response/` | `~/.gemini/config/skills/fast-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fast/skills/fast-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fast/skills/fast-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fast/skills/fast-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.usenix.org/conference/fast27/call-for-papers and to follow that page when they disagree.
