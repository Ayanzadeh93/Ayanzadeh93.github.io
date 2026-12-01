# hotos-author-response

Use when HotOS authors need to answer objections: no response phase is announced, so in the text, in the camera-ready, and in the room. Does not write rebuttals to reviewers.

Venue: **HotOS** (Computer systems, position papers).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hotos-author-response/` | `~/.claude/skills/hotos-author-response/` |
| Codex | `.agents/skills/hotos-author-response/` | `~/.agents/skills/hotos-author-response/` |
| Antigravity | `.agents/skills/hotos-author-response/` | `~/.gemini/config/skills/hotos-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hotos/skills/hotos-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hotos/skills/hotos-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hotos/skills/hotos-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigops.org/s/conferences/hotos/2027/cfp.html and to follow that page when they disagree.
