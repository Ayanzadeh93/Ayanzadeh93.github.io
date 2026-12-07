---
name: iccad-topic-selection
description: Use when deciding whether an EDA, chip design or hardware-AI result suits ICCAD, which topic group it sits in, and regular paper against other routes. Based on the 2026 call. Does not write.
---

# ICCAD topic selection

ICCAD is the IEEE/ACM International Conference on Computer-Aided Design. The 2026 edition, the 45th, ran 8 to 12 November 2026 in San Jose. On 7 December 2026 the address iccad.com/2027 returned not found and the home page showed only 2026, so scope statements here are last cycle's.

Call: https://iccad.com/2026/authors/call-for-papers

## Three topic groups in 2026

| Group | Contains |
|---|---|
| System-level CAD | System design and HW/SW co-design; embedded, CPS and IoT; AI algorithms and applications; CAD for AI; AI hardware; reconfigurable computing; security algorithms and secure architectures; low power and approximate computing; 3D ICs, chiplets and packaging; physical AI and embodied intelligence |
| Synthesis, verification, physical design, analysis, simulation, modeling | High-level and logic synthesis; test and verification; partitioning, floorplanning, placement; clock and routing; manufacturability and reliability; timing, power, signal integrity; analog, mixed-signal, RF and multi-domain modeling |
| Emerging technologies and paradigms | Neuromorphic and bio-inspired; quantum, DNA and other new paradigms; nanoscale and post-CMOS devices; CAD for biology |

The list in the call is open ended. Still, find your line in it before writing, and phrase the title so a reviewer on that line recognises the problem.

## The design automation test

Ask what decision or step in designing hardware gets better. "A network is accelerated" is one chip. "A method chooses the accelerator configuration for any network under an area budget" is design automation. Single-design reports can still work when they teach a methodology; they struggle when they only report numbers for one tapeout or one FPGA bitstream.

## LLM and agent papers

The 2026 list names large language models for design and verification, agentic design assistants and EDA datasets. A paper there has to survive the EDA question: does the generated RTL, constraint or script pass the same checks a human's would, at what compute cost, and compared with which conventional flow? A text-similarity score alone is weak evidence.

## Regular paper or another route

| You have | Route in the 2026 call |
|---|---|
| A finished method with evaluation | Regular paper. The call says preliminary work is at a disadvantage |
| A topic with several speakers | Special session or panel proposal |
| Teaching material | Tutorial proposal; tutorials take no papers |
| Early student research | ACM Student Research Competition |
| A tool entry to a shared problem | CAD Contest at ICCAD, with its own rules |

## Neighbouring venues

DAC and DATE overlap widely; ASP-DAC too. FPGA-centred work may fit FPGA or FCCM, architecture ideas ISCA or MICRO, solid-state circuits ISSCC, formal methods FMCAD or CAV. Choose by who would build on the result, then check that venue's own dates and dual submission rule.

## Prior publication

A workshop paper without archived proceedings, or one kept out of them, and preprints such as arXiv are allowed. Previously published or simultaneously submitted work is summarily rejected.

## Two borderline cases

**A GPU-parallel timing engine.** A good fit when accuracy against a reference timer is reported next to the speed, and when you say which optimisation loop becomes possible because analysis is now cheap. Speed with unexplained slack differences is not yet a result.

**A new in-memory computing macro.** It fits as design automation if there is a mapping, sizing or modeling method others can apply to their own arrays. A measured chip with no method is closer to a circuits venue.

## Output

```text
[ICCAD fit] strong / possible / better at <venue>
[Group and line] <topic>
[Design step improved] <one sentence>
[Finished?] yes / no: <missing>
```

## Reverify each cycle

- Topic list, routes, prior-publication wording in the new call.
