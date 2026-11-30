# imc-author-response

Use when writing the short IMC rebuttal, the cover of a one-shot revision, or the list of changes since an earlier rejection. Answers with recomputed numbers and limits. Does not add studies.

Venue: **IMC** (Internet and network measurement).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/imc-author-response/` | `~/.claude/skills/imc-author-response/` |
| Codex | `.agents/skills/imc-author-response/` | `~/.agents/skills/imc-author-response/` |
| Antigravity | `.agents/skills/imc-author-response/` | `~/.gemini/config/skills/imc-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/imc/skills/imc-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/imc/skills/imc-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/imc/skills/imc-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/imc/2027/cfp/ and to follow that page when they disagree.
