# fast-workflow

Use when planning a FAST submission across spring and fall deadlines, response days, shepherding, one-shot revision, and artifacts. Orders hardware and aging work first. Does not write.

Venue: **FAST** (File and storage systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fast-workflow/` | `~/.claude/skills/fast-workflow/` |
| Codex | `.agents/skills/fast-workflow/` | `~/.agents/skills/fast-workflow/` |
| Antigravity | `.agents/skills/fast-workflow/` | `~/.gemini/config/skills/fast-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fast/skills/fast-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fast/skills/fast-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fast/skills/fast-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.usenix.org/conference/fast27/call-for-papers and to follow that page when they disagree.
