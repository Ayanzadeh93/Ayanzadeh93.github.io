# NeurIPS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for NeurIPS (Machine learning). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about NeurIPS

The paper checklist has been mandatory. A missing checklist was a desk reject in the 2026 snapshot. Answer every item with a section pointer or an explicit not-applicable.

## Skills

| Skill | What it does |
|---|---|
| [neurips-topic-selection](skills/neurips-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [neurips-workflow](skills/neurips-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [neurips-writing-style](skills/neurips-writing-style/) | Write for how this venue's reviewers actually read. |
| [neurips-related-work](skills/neurips-related-work/) | Place the paper against this venue and its sibling venues. |
| [neurips-experiments](skills/neurips-experiments/) | Choose the evidence this venue expects for the claim. |
| [neurips-reproducibility](skills/neurips-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [neurips-supplementary](skills/neurips-supplementary/) | Split the main paper from the file reviewers may skip. |
| [neurips-artifact](skills/neurips-artifact/) | Prepare the anonymous review artifact and the public release. |
| [neurips-submission](skills/neurips-submission/) | Audit the files against the live call before upload. |
| [neurips-review-process](skills/neurips-review-process/) | Read the reviews in the order that can change the decision. |
| [neurips-author-response](skills/neurips-author-response/) | Answer the reviews inside this venue's response format. |
| [neurips-camera-ready](skills/neurips-camera-ready/) | Turn the accepted paper into the version of record. |
| [neurips-oral](skills/neurips-oral/) | Cut the paper into this venue's talk slot. |
| [neurips-poster](skills/neurips-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/neurips/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/neurips/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/neurips/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `neurips-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `neurips-workflow`
- Write for how this venue's reviewers actually read. → `neurips-writing-style`
- Place the paper against this venue and its sibling venues. → `neurips-related-work`

## Pack structure

```
packs/neurips/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── neurips-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://neurips.cc/Conferences/2026/CallForPapers before a submission.
- Length stored here: NeurIPS 2026 snapshot: 9 pages of main text for review and 10 for camera-ready. References, appendix, and the paper checklist sit outside the limit.
- Response stored here: Recent public guidance used a per-review cap on the order of 10,000 characters. Verify the live FAQ. No identifying links.
- Poster stored here: Confirm the NeurIPS poster size on the current presenter page.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
