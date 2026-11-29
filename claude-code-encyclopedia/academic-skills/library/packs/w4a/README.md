# W4A skills

CORE 2026 rank: not A*, A, or B. See [by rank](../by-rank/) for why. The rank is not a submission rule.

Conference skills for W4A (Web accessibility). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about W4A

Say what on the web changed. If WCAG is used, cite the success criteria that were tested. An automated scan is an audit result, not a user study.

## Skills

| Skill | What it does |
|---|---|
| [w4a-topic-selection](skills/w4a-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [w4a-workflow](skills/w4a-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [w4a-writing-style](skills/w4a-writing-style/) | Write for how this venue's reviewers actually read. |
| [w4a-related-work](skills/w4a-related-work/) | Place the paper against this venue and its sibling venues. |
| [w4a-experiments](skills/w4a-experiments/) | Choose the evidence this venue expects for the claim. |
| [w4a-reproducibility](skills/w4a-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [w4a-supplementary](skills/w4a-supplementary/) | Split the main paper from the file reviewers may skip. |
| [w4a-artifact](skills/w4a-artifact/) | Prepare the anonymous review artifact and the public release. |
| [w4a-submission](skills/w4a-submission/) | Audit the files against the live call before upload. |
| [w4a-review-process](skills/w4a-review-process/) | Read the reviews in the order that can change the decision. |
| [w4a-author-response](skills/w4a-author-response/) | Answer the reviews inside this venue's response format. |
| [w4a-camera-ready](skills/w4a-camera-ready/) | Turn the accepted paper into the version of record. |
| [w4a-oral](skills/w4a-oral/) | Cut the paper into this venue's talk slot. |
| [w4a-poster](skills/w4a-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/w4a/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/w4a/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/w4a/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `w4a-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `w4a-workflow`
- Write for how this venue's reviewers actually read. → `w4a-writing-style`
- Place the paper against this venue and its sibling venues. → `w4a-related-work`

## Pack structure

```
packs/w4a/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── w4a-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://www.w4a.info/ before a submission.
- Length stored here: No page limit is stored. No W4A writing pack was found in the catalogs checked.
- Response stored here: Read the current W4A response rule before drafting.
- Poster stored here: Confirm whether the current year has a poster or demo track.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/mgifford/accessibility-skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
