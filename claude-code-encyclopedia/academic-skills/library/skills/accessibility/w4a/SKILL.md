---
name: w4a-paper
description: Draft or review a Web for All (W4A) paper about web accessibility. Use when the contribution is web-specific. Do not reuse a WCAG audit skill as the paper.
---

# W4A paper

## When to use

The user is writing for the Web4All conference. The work should be about access on the web: authoring tools, browsers, standards, evaluation methods, or a study of web use. A general assistive-technology paper may fit ASSETS better. A general HCI paper may fit CHI better.

## Verify first

Open the current W4A call. This skill does not store a page limit or a template name.

- https://www.w4a.info/

No W4A writing pack was found in the conference-skill catalogs checked.

## Workflow

1. Say what on the web changed: a page, a widget, an authoring flow, a browser feature, or an evaluation method.
2. If the paper uses WCAG, cite the success criteria that were actually tested. Do not treat "we followed WCAG" as a result.
3. Report assistive technology, browser, and version. A screen-reader bug that disappears in another version is not a universal finding.
4. Include disabled web users in the evidence when the claim is about their experience. If the evidence is only an automated scan, label the claim as an audit result, not a user study.
5. Cite W4A, ASSETS, and the relevant W3C documents. Use `skills/shared/related-work/`.
6. Keep product-audit skills out of the writing loop except as a method detail. Those skills check a UI. They do not write the paper. Examples: https://github.com/mgifford/accessibility-skills and the accessibility-engineering skill in https://github.com/addyosmani/agent-skills.

## Output

The web-specific contribution, the WCAG criteria actually tested or an explicit "not a WCAG audit," and the call URL if it was opened.

## Do not

- Turn an axe report into a full paper without a research question.
- Invent user quotes from an automated scan.

## Sources

- https://www.w4a.info/
- https://github.com/mgifford/accessibility-skills (UI audits, not paper writing)
- https://github.com/brycewang-stanford/Awesome-Journal-Skills (no W4A pack in the catalog checked)
