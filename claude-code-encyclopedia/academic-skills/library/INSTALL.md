# Install

A skill is a folder that contains `SKILL.md` directly. Copy that folder. Do not nest it again (`.../skills/cvpr-submission/cvpr-submission/SKILL.md` will not load). Start a new session after copying.

Packs live in `packs/<venue>/skills/<skill>/`.

| Agent | One project | Every project on this machine |
|---|---|---|
| Claude Code | `.claude/skills/<skill>/` | `~/.claude/skills/<skill>/` |
| Codex | `.agents/skills/<skill>/` | `~/.agents/skills/<skill>/` |
| Antigravity | `.agents/skills/<skill>/` | `~/.gemini/config/skills/<skill>/` |

Some installs still read older folders: Codex `~/.codex/skills/`, Antigravity `~/.gemini/antigravity/skills/` and `.agent/skills/`. Use the table first.

## One skill

From the repository root, replace `cvpr-submission` with the skill folder name:

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/cvpr/skills/cvpr-submission ~/.claude/skills/
cp -R packs/cvpr/skills/cvpr-submission ~/.agents/skills/
cp -R packs/cvpr/skills/cvpr-submission ~/.gemini/config/skills/
```

Install only the agents you use.

## One conference

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/cvpr/skills/* ~/.claude/skills/
cp -R packs/neurips/skills/* ~/.agents/skills/
cp -R packs/assets/skills/* ~/.gemini/config/skills/
```

## Check

- Claude Code: `/skills`
- Codex: `/skills`, or `$` to pick a skill
- Antigravity: `/skills`

If nothing appears, the copy is one directory too deep, or the session was not restarted.

## Package later

Each pack has `.claude-plugin/plugin.json` listing its skills. That is the unit for a later marketplace package. Nothing is published yet.
