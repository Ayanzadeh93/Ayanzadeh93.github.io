# ACL skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for ACL (Natural language processing). Fifteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about ACL

A limitations section is required. In the 2026 snapshot a missing one was a desk reject. The Responsible NLP checklist is required. ARR formatting and the anthology camera-ready are not always the same step.

## Skills

| Skill | What it does |
|---|---|
| [acl-topic-selection](skills/acl-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [acl-workflow](skills/acl-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [acl-writing-style](skills/acl-writing-style/) | Write for how this venue's reviewers actually read. |
| [acl-related-work](skills/acl-related-work/) | Place the paper against this venue and its sibling venues. |
| [acl-experiments](skills/acl-experiments/) | Choose the evidence this venue expects for the claim. |
| [acl-reproducibility](skills/acl-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [acl-supplementary](skills/acl-supplementary/) | Split the main paper from the file reviewers may skip. |
| [acl-artifact](skills/acl-artifact/) | Prepare the anonymous review artifact and the public release. |
| [acl-submission](skills/acl-submission/) | Audit the files against the live call before upload. |
| [acl-commitment](skills/acl-commitment/) | Commit an ARR-reviewed paper to ACL, once the upload and the reviews are done. |
| [acl-review-process](skills/acl-review-process/) | Read the reviews in the order that can change the decision. |
| [acl-author-response](skills/acl-author-response/) | Answer the reviews inside this venue's response format. |
| [acl-camera-ready](skills/acl-camera-ready/) | Turn the accepted paper into the version of record. |
| [acl-oral](skills/acl-oral/) | Cut the paper into this venue's talk slot. |
| [acl-poster](skills/acl-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/acl/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/acl/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/acl/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `acl-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `acl-workflow`
- Write for how this venue's reviewers actually read. → `acl-writing-style`
- Place the paper against this venue and its sibling venues. → `acl-related-work`

## Pack structure

```
packs/acl/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── acl-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://2026.aclweb.org/calls/main_conference_papers/ before a submission.
- Length stored here: ACL 2026 snapshot: long papers 8 pages at review and 9 at camera-ready; short papers 4 and 5. References, appendix, limitations, and ethics sit outside the limit.
- Response stored here: Use the current ARR author-response window. Do not assume a CVPR one-page PDF.
- Poster stored here: Confirm the ACL poster or demo size on the current call.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.
