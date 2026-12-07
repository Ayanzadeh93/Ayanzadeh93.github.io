# stacs-author-response

Use when writing a STACS rebuttal in EasyChair after receiving reviews: triage, correcting misreadings, handling a claimed proof gap and staying anonymous. Gives a structure and examples. Does not invent results.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-author-response/` | `~/.claude/skills/stacs-author-response/` |
| Codex | `.agents/skills/stacs-author-response/` | `~/.agents/skills/stacs-author-response/` |
| Antigravity | `.agents/skills/stacs-author-response/` | `~/.gemini/config/skills/stacs-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
