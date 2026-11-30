# esop-author-response

Use when writing the ESOP rebuttal in its three days or the change list for a round 1 revision. Puts soundness first and separates yes, no, and open. Does not extend results.

Venue: **ESOP** (Programming languages and systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esop-author-response/` | `~/.claude/skills/esop-author-response/` |
| Codex | `.agents/skills/esop-author-response/` | `~/.agents/skills/esop-author-response/` |
| Antigravity | `.agents/skills/esop-author-response/` | `~/.gemini/config/skills/esop-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esop/skills/esop-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esop/skills/esop-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esop/skills/esop-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://etaps.org/2027/conferences/esop/ and to follow that page when they disagree.
