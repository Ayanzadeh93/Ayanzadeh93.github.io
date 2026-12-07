# esa-author-response

Use when someone asks for an ESA rebuttal, or wants to answer ESA reviews: explains that the 2026 call describes none, and how to handle chair queries, post-decision revisions and resubmission notes. Does not invent a rebuttal channel.

Venue: **ESA** (Algorithms).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esa-author-response/` | `~/.claude/skills/esa-author-response/` |
| Codex | `.agents/skills/esa-author-response/` | `~/.agents/skills/esa-author-response/` |
| Antigravity | `.agents/skills/esa-author-response/` | `~/.gemini/config/skills/esa-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esa/skills/esa-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esa/skills/esa-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esa/skills/esa-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://algo-conference.org/2026/esa/ and to follow that page when they disagree.
