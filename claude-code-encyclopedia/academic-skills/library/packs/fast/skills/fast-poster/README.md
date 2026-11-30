# fast-poster

Use when planning a FAST work-in-progress or poster. The call mentions poster sessions and lists WiP and poster chairs, but gives no rules yet. Does not shorten talks.

Venue: **FAST** (File and storage systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fast-poster/` | `~/.claude/skills/fast-poster/` |
| Codex | `.agents/skills/fast-poster/` | `~/.agents/skills/fast-poster/` |
| Antigravity | `.agents/skills/fast-poster/` | `~/.gemini/config/skills/fast-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fast/skills/fast-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fast/skills/fast-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fast/skills/fast-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.usenix.org/conference/fast27/call-for-papers and to follow that page when they disagree.
