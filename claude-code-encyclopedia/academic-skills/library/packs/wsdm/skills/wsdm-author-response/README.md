# wsdm-author-response

Use when someone wants to answer WSDM reviews. The call has no rebuttal, so this handles process errors, Findings messages, and turning reviews into a revision plan. Does not argue scores.

Venue: **WSDM** (Web search and data mining).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/wsdm-author-response/` | `~/.claude/skills/wsdm-author-response/` |
| Codex | `.agents/skills/wsdm-author-response/` | `~/.agents/skills/wsdm-author-response/` |
| Antigravity | `.agents/skills/wsdm-author-response/` | `~/.gemini/config/skills/wsdm-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/wsdm/skills/wsdm-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/wsdm/skills/wsdm-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/wsdm/skills/wsdm-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.wsdm-conference.org/2027/cffp.html and to follow that page when they disagree.
