# uai-workflow

Use when planning a UAI paper through OpenReview accounts, a February deadline, a ten-day discussion, and July files. Includes the duty to review. Does not draft.

Venue: **UAI** (Uncertainty in artificial intelligence).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/uai-workflow/` | `~/.claude/skills/uai-workflow/` |
| Codex | `.agents/skills/uai-workflow/` | `~/.agents/skills/uai-workflow/` |
| Antigravity | `.agents/skills/uai-workflow/` | `~/.gemini/config/skills/uai-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/uai/skills/uai-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/uai/skills/uai-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/uai/skills/uai-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://auai.org/uai2026/call_for_papers and to follow that page when they disagree.
