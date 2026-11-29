---
name: icml-checklist
description: Check an ICML submission for the main-body page limit, required impact statement, double-blind anonymity, and LaTeX-only format. Use before upload or camera-ready.
---

# ICML checklist

## When to use

The user is submitting, rebutting, or producing camera-ready files for ICML.

## Verify first

- https://icml.cc/Conferences/2026/AuthorInstructions
- https://icml.cc/Conferences/2026/CallForPapers

## Snapshot (ICML 2026, from the author instructions and a May 2026 venue table)

- LaTeX only. Other typesetting is not accepted.
- Review: main body over 8 pages is automatically rejected. References, the impact statement, and the appendix are outside that limit in the venue-table snapshot.
- Camera-ready: one extra page has been allowed for the body (9 pages in the 2026 instructions).
- Double-blind. No acknowledgements, grant numbers, or links that identify the authors. Cite prior work in the third person.
- Impact statement: required at submission, unnumbered, before the references, page-exempt. Confirm the current wording.
- Rebuttal: anonymous, and recent public guidance has capped each response near 5,000 characters. Open the live FAQ before drafting. No identifying or shortened URLs.
- At least one author must sign the publishing release for camera-ready. An oral presenter may also need the recording release. See the ICML consent form linked from the author instructions.

## Workflow

1. Compile with the official ICML style. Confirm the body stops within the live limit.
2. Read the impact statement as a reviewer. It should name a plausible use and a plausible harm or limitation, not a slogan.
3. Run the anonymity pass on the PDF and the supplement.
4. Draft the response with `skills/shared/rebuttal/` inside the live character cap.
5. For the long pack, use https://github.com/brycewang-stanford/Awesome-Journal-Skills (ICML-Skills) instead of copying it.

## Output

Pass or fail for body length, impact statement, anonymity, and response length.

## Sources

- https://icml.cc/Conferences/2026/AuthorInstructions
- https://github.com/thinkwee/BeforeSubmitSkill
- https://github.com/brycewang-stanford/Awesome-Journal-Skills
