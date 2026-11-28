# WACV skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for WACV (Computer vision). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about WACV

State the application setting in the introduction. Reviewers expect a concrete vision application, not only a benchmark increment.

## Skills

| Skill | What it does |
|---|---|
| [wacv-topic-selection](skills/wacv-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [wacv-workflow](skills/wacv-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [wacv-writing-style](skills/wacv-writing-style/) | Write for how this venue's reviewers actually read. |
| [wacv-related-work](skills/wacv-related-work/) | Place the paper against this venue and its sibling venues. |
| [wacv-experiments](skills/wacv-experiments/) | Choose the evidence this venue expects for the claim. |
| [wacv-reproducibility](skills/wacv-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [wacv-supplementary](skills/wacv-supplementary/) | Split the main paper from the file reviewers may skip. |
| [wacv-artifact](skills/wacv-artifact/) | Prepare the anonymous review artifact and the public release. |
| [wacv-submission](skills/wacv-submission/) | Audit the files against the live call before upload. |
| [wacv-review-process](skills/wacv-review-process/) | Read the reviews in the order that can change the decision. |
| [wacv-author-response](skills/wacv-author-response/) | Answer the reviews inside this venue's response format. |
| [wacv-camera-ready](skills/wacv-camera-ready/) | Turn the accepted paper into the version of record. |
| [wacv-oral](skills/wacv-oral/) | Cut the paper into this venue's talk slot. |
| [wacv-poster](skills/wacv-poster/) | Lay out this venue's poster after the live board size is confirmed. |

## Install the whole pack

Install one skill, or copy every folder under `skills/`. Paths differ by agent. Restart the session after copying.

| Agent | Project folder | Personal folder |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Antigravity | `.agents/skills/` | `~/.gemini/config/skills/` |

From the repository root:

```bash
# Claude Code
mkdir -p ~/.claude/skills
cp -R packs/wacv/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/wacv/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/wacv/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `wacv-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `wacv-workflow`
- Write for how this venue's reviewers actually read. → `wacv-writing-style`
- Place the paper against this venue and its sibling venues. → `wacv-related-work`

## Pack structure

```
packs/wacv/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── wacv-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://wacv.thecvf.com/ before a submission.
- Length stored here: No page limit is stored here. A reliable snapshot was not available when this pack was written.
- Response stored here: Do not assume a CVPR one-page PDF. Read the current WACV rebuttal rule.
- Poster stored here: Confirm the WACV board on the current call.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
