# cade-author-response

Use when writing the CADE rebuttal in late April: settle correctness questions first, quote definitions, give counterexample analysis, promise bounded edits. Does not rewrite the paper.

Venue: **CADE** (Automated deduction).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cade-author-response/` | `~/.claude/skills/cade-author-response/` |
| Codex | `.agents/skills/cade-author-response/` | `~/.agents/skills/cade-author-response/` |
| Antigravity | `.agents/skills/cade-author-response/` | `~/.gemini/config/skills/cade-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cade/skills/cade-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cade/skills/cade-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cade/skills/cade-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fscd-cade.science.ru.nl/calls/papers-cade and to follow that page when they disagree.
