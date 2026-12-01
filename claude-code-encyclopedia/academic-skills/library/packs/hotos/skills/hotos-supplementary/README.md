# hotos-supplementary

Use when bringing a HotOS paper to five pages at 10 on 12 points without tricks and without appendix, and choosing what to lose. Does not write.

Venue: **HotOS** (Computer systems, position papers).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hotos-supplementary/` | `~/.claude/skills/hotos-supplementary/` |
| Codex | `.agents/skills/hotos-supplementary/` | `~/.agents/skills/hotos-supplementary/` |
| Antigravity | `.agents/skills/hotos-supplementary/` | `~/.gemini/config/skills/hotos-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hotos/skills/hotos-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hotos/skills/hotos-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hotos/skills/hotos-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigops.org/s/conferences/hotos/2027/cfp.html and to follow that page when they disagree.
