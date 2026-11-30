# fast-related-work

Use when writing FAST related work and the disclosures around it: workshop versions, arXiv, rapid resubmission. Compares designs by where the cost goes. Does not run systems.

Venue: **FAST** (File and storage systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fast-related-work/` | `~/.claude/skills/fast-related-work/` |
| Codex | `.agents/skills/fast-related-work/` | `~/.agents/skills/fast-related-work/` |
| Antigravity | `.agents/skills/fast-related-work/` | `~/.gemini/config/skills/fast-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fast/skills/fast-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fast/skills/fast-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fast/skills/fast-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.usenix.org/conference/fast27/call-for-papers and to follow that page when they disagree.
