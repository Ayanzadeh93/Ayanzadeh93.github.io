# msr-writing-style

Use when drafting an MSR paper so that sampling, filters, measures and claims are readable and correctly scoped. Does not design the analysis or check formatting.

Venue: **MSR** (Mining software repositories).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/msr-writing-style/` | `~/.claude/skills/msr-writing-style/` |
| Codex | `.agents/skills/msr-writing-style/` | `~/.agents/skills/msr-writing-style/` |
| Antigravity | `.agents/skills/msr-writing-style/` | `~/.gemini/config/skills/msr-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/msr/skills/msr-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/msr/skills/msr-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/msr/skills/msr-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.msrconf.org/track/msr-2027-technical-papers and to follow that page when they disagree.
