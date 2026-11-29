# ICLR skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for ICLR (Machine learning). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about ICLR

Do not hide the experiment that supports the claim only in the appendix.

## Skills

| Skill | What it does |
|---|---|
| [iclr-topic-selection](skills/iclr-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [iclr-workflow](skills/iclr-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [iclr-writing-style](skills/iclr-writing-style/) | Write for how this venue's reviewers actually read. |
| [iclr-related-work](skills/iclr-related-work/) | Place the paper against this venue and its sibling venues. |
| [iclr-experiments](skills/iclr-experiments/) | Choose the evidence this venue expects for the claim. |
| [iclr-reproducibility](skills/iclr-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [iclr-supplementary](skills/iclr-supplementary/) | Split the main paper from the file reviewers may skip. |
| [iclr-artifact](skills/iclr-artifact/) | Prepare the anonymous review artifact and the public release. |
| [iclr-submission](skills/iclr-submission/) | Audit the files against the live call before upload. |
| [iclr-review-process](skills/iclr-review-process/) | Read the reviews in the order that can change the decision. |
| [iclr-author-response](skills/iclr-author-response/) | Answer the reviews inside this venue's response format. |
| [iclr-camera-ready](skills/iclr-camera-ready/) | Turn the accepted paper into the version of record. |
| [iclr-oral](skills/iclr-oral/) | Cut the paper into this venue's talk slot. |
| [iclr-poster](skills/iclr-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/iclr/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/iclr/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/iclr/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `iclr-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `iclr-workflow`
- Write for how this venue's reviewers actually read. → `iclr-writing-style`
- Place the paper against this venue and its sibling venues. → `iclr-related-work`

## Pack structure

```
packs/iclr/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── iclr-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://iclr.cc/Conferences/2026/AuthorGuide before a submission.
- Length stored here: ICLR 2026 author guide: 9 pages of main text at submission, 10 during discussion and camera-ready. References do not count. The appendix may be long, and reviewers are not required to read it.
- Response stored here: The 2026 discussion window allowed a revised PDF. Area chairs could ignore a paper that became substantially different. Confirm whether this year still allows a PDF revision.
- Poster stored here: Confirm the ICLR poster size on the current presenter page.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
