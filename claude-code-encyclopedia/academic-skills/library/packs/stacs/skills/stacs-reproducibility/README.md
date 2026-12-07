# stacs-reproducibility

Use when making a STACS paper's proofs checkable by others: complete full version, dependency of lemmas, parameter settings, computational certificates and AI-use records. Gives audit steps. Does not certify correctness.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-reproducibility/` | `~/.claude/skills/stacs-reproducibility/` |
| Codex | `.agents/skills/stacs-reproducibility/` | `~/.agents/skills/stacs-reproducibility/` |
| Antigravity | `.agents/skills/stacs-reproducibility/` | `~/.gemini/config/skills/stacs-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
