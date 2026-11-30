# FPGA skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about FPGA

Long and short papers are separate competitions, a paper is judged only in the category it entered, and either can be taken as a poster instead. Scope now covers CGRAs, NPUs, AI Engines, and other spatial fabrics. The industry track hides author names but must reveal affiliation and product.

Call: https://www.isfpga.org/call-for-papers/

Stored length: 10 pages for a long paper and 6 for a short one, excluding references, in ACM `sigconf`. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [fpga-topic-selection](skills/fpga-topic-selection/) | Use when deciding whether a hardware paper fits FPGA, as long, short, or industry track. Tests what the fabric contributes. Does not check the PDF or write a rebuttal. |
| [fpga-workflow](skills/fpga-workflow/) | Use when scheduling an FPGA paper around compile time, two deadlines with no extensions, rebuttal, and camera-ready. Flags moved dates. Does not design experiments. |
| [fpga-writing-style](skills/fpga-writing-style/) | Use when writing or revising FPGA prose. Gets the device, flow stage, and bottleneck on page 1 and makes every number say where it came from. Does not count pages. |
| [fpga-related-work](skills/fpga-related-work/) | Use when comparing an FPGA paper with prior devices, tools, and accelerators. Makes numbers from different nodes and flows comparable, or says they are not. Does not run new designs. |
| [fpga-experiments](skills/fpga-experiments/) | Use when planning FPGA evaluation, whether CAD, architecture, accelerator, HLS, or AI-assisted design. Sets seeds, stages, boards, and GPU comparisons. Does not keep the logs. |
| [fpga-reproducibility](skills/fpga-reproducibility/) | Use when recording FPGA builds so a reported number can be traced to a bitstream. Covers tool versions, constraints, seeds, and board state. Does not handle badges. |
| [fpga-supplementary](skills/fpga-supplementary/) | Use when fitting an FPGA paper into 10 or 6 pages with nothing but references outside. Chooses between long and short and cuts for hardware readers. Does not prepare artifacts. |
| [fpga-artifact](skills/fpga-artifact/) | Use when deciding on or preparing FPGA artifact evaluation. Separates the 2027 call from a stale FPGA 2024 page and covers hardware, tool licences, and blinding. Does not audit the paper. |
| [fpga-submission](skills/fpga-submission/) | Use when auditing an FPGA PDF and HotCRP entry. Checks category limits, sigconf, blinding of people, grants, and repositories, five-year conflicts, and the artifact answer. Does not rewrite text. |
| [fpga-review-process](skills/fpga-review-process/) | Use when FPGA reviews arrive or the decision is out. Reads them by category, explains the poster outcome, and picks what a rebuttal could change. Does not write it. |
| [fpga-author-response](skills/fpga-author-response/) | Use when drafting the optional FPGA rebuttal. Answers reviewers' questions with report-backed numbers inside the window. Does not introduce a new design. |
| [fpga-camera-ready](skills/fpga-camera-ready/) | Use after FPGA acceptance to unblind, complete promised edits, and publish with ACM. Covers long, short, and poster outcomes and the TRETS invitation. Does not redo experiments. |
| [fpga-oral](skills/fpga-oral/) | Use when preparing an FPGA regular or brief presentation. Builds it on one bottleneck seen on the device, with timing for a long or short slot. Does not make a board. |
| [fpga-poster](skills/fpga-poster/) | Use when an FPGA long or short submission is accepted as a poster. Clarifies what is published and lays out a board around a floorplan. Does not trim the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/fpga/skills/* ~/.claude/skills/
cp -R packs/fpga/skills/* ~/.agents/skills/
cp -R packs/fpga/skills/* ~/.gemini/config/skills/
```
