# ches-author-response

Use when writing the TCHES rebuttal in its six days, the requirement document of a major revision, or a mail that asks approval to resubmit. Uses stored sessions. Does not promise silicon.

Venue: **CHES** (Cryptographic hardware and embedded systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ches-author-response/` | `~/.claude/skills/ches-author-response/` |
| Codex | `.agents/skills/ches-author-response/` | `~/.agents/skills/ches-author-response/` |
| Antigravity | `.agents/skills/ches-author-response/` | `~/.gemini/config/skills/ches-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ches/skills/ches-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ches/skills/ches-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ches/skills/ches-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://ches.iacr.org/2027/callforpapers.php and to follow that page when they disagree.
