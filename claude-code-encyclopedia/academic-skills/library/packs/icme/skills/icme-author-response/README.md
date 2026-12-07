# icme-author-response

Use when writing the one-page ICME rebuttal on the official template between 26 February and 4 March 2027, aimed at area chairs. Corrects facts without new contributions. Does not revise the paper.

Venue: **ICME** (Multimedia).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icme-author-response/` | `~/.claude/skills/icme-author-response/` |
| Codex | `.agents/skills/icme-author-response/` | `~/.agents/skills/icme-author-response/` |
| Antigravity | `.agents/skills/icme-author-response/` | `~/.gemini/config/skills/icme-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icme/skills/icme-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icme/skills/icme-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icme/skills/icme-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.ieeeicme.org/authors/initial-author-instructions and to follow that page when they disagree.
