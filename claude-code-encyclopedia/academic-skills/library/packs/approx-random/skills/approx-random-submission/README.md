# approx-random-submission

Use when auditing an APPROX or RANDOM PDF before upload: title page, ten-page front, letter paper, 11-point type, 1-inch margins, page numbers, anonymity and the correct EasyChair server. Runs checks. Does not edit.

Venue: **APPROX/RANDOM** (Approximation and randomization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/approx-random-submission/` | `~/.claude/skills/approx-random-submission/` |
| Codex | `.agents/skills/approx-random-submission/` | `~/.agents/skills/approx-random-submission/` |
| Antigravity | `.agents/skills/approx-random-submission/` | `~/.gemini/config/skills/approx-random-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/approx-random/skills/approx-random-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/approx-random/skills/approx-random-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/approx-random/skills/approx-random-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf and to follow that page when they disagree.
