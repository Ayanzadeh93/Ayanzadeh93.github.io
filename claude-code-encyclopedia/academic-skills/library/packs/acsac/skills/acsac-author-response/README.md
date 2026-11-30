# acsac-author-response

Use when writing the ACSAC author response or the note that accompanies a minor revision. Leads with evidence of use and corrections of compliance. Does not add unrequested results.

Venue: **ACSAC** (Applied computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/acsac-author-response/` | `~/.claude/skills/acsac-author-response/` |
| Codex | `.agents/skills/acsac-author-response/` | `~/.agents/skills/acsac-author-response/` |
| Antigravity | `.agents/skills/acsac-author-response/` | `~/.gemini/config/skills/acsac-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/acsac/skills/acsac-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/acsac/skills/acsac-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/acsac/skills/acsac-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.acsac.org/2026/submissions/papers/ and to follow that page when they disagree.
