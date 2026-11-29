---
name: chi-accessibility-paper
description: Adapt a CHI paper for the accessibility subcommittee. Use together with the CHI checklist when the work is about disability, access, or assistive technology rather than a general HCI topic.
---

# CHI accessibility paper

## When to use

The user is sending accessibility research to CHI, not to ASSETS and not to CVPR. Run `skills/hci/chi/` for the ACM template, contribution type, and anonymity. This skill adds the access-research checks.

## Verify first

Confirm that the current CHI call still has an accessibility subcommittee and read its description.

- https://chi.acm.org/

## Workflow

1. Say why this is CHI rather than ASSETS. Typical reasons: the contribution is a general HCI method shown in an access setting, or the primary audience is the broader CHI community. If the only audience is the accessibility community, say that ASSETS may be a better fit. See `skills/accessibility/assets/`.
2. Name the access barrier in the first page, in concrete terms. Do not make the reader wait until the study section to learn who is excluded.
3. Involve disabled people in proportion to the claim. A claim about lived experience needs their participation. A claim about a technical component can be narrower, but then the paper must not over-claim the lived result.
4. Cite both literatures: CHI accessibility papers and ASSETS papers. A related-work section that only cites vision or NLP papers is not enough. Use `skills/shared/related-work/`.
5. Describe assistive technology, version, and task. Describe compensation and consent without identifying participants in a review copy.
6. Include a limitation that an access researcher would actually raise: who was not recruited, which assistive technology was not tested, or which language or region the study misses.
7. For a system that is also a vision or ML model, keep the model evaluation, but do not let the benchmark table replace the access argument.

## Output

- Why CHI, or a recommendation to consider ASSETS instead.
- The barrier, who was involved, and which claims are unsupported.
- Neighboring CHI and ASSETS papers the related-work section still needs.

## Do not

- Reuse a WCAG audit skill as the paper structure.
- Describe people only by a diagnosis when the barrier is about a tool or an environment.

## Sources

The CHI layer points at the existing CHI pack. The accessibility layer was written because that pack does not replace an access-research check.

- https://github.com/brycewang-stanford/Awesome-Journal-Skills (CHI-Skills)
- https://github.com/makeabilitylab/accessibility-literature-survey
- https://chi.acm.org/
