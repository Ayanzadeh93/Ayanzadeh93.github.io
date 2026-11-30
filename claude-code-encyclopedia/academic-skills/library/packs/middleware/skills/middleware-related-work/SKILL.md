---
name: middleware-related-work
description: Use when comparing Middleware papers by contract and placement, keeping essential self-references and no pointers to preprints. Does not evaluate.
---

# Middleware related work

Use this for the section.

Call: https://middleware-conf.github.io/2027/call-for-papers/

## Compare contracts

Implementations age, and contracts last. For each close system give one line in the same box as yours: promises, trust, what varies below, who adapts (program, operator, platform), cost. Two systems with the same contract are rivals and must be measured. Two with different contracts are compared by argument.

| System | Promises | Trusts | Portable over | Adapts | Cost |
|---|---|---|---|---|---|
| <rival> | | | | | |
| <industrial product> | | | | | |
| <older middleware> | | | | | |
| ours | | | | | |

The third row matters here. Much of what is now called an agent framework, a service mesh, or a workflow engine has ancestors in message queues, CORBA, tuple spaces, actors, and grid computing. The topics list invites critical reviews of such paradigms. Finding the ancestor makes the new part visible.

## Industrial systems

Compare with the product people use, by version and configuration. Documentation is a citable source for a contract. Terms of some services forbid publishing benchmarks: check them.

## Self-reference under this call

- Include all relevant work, your own too. Leaving it out may reveal you by omission.
- Third person.
- **Limit self-references to the essential ones.**
- Do **not** reference non-peer-reviewed variants of the submitted paper, such as technical reports or downloadable versions.
- Links to your online content only if anonymized.
- Violations are subject to immediate rejection.

## Preprints

While under review you may present at non-public events, post to an archive, and disclose vulnerabilities to vendors. Do not advertise widely, and use a different name for the system in the submission than online. Search the PDF, figures, configuration listings, and repository for the public name.

## Overlap

Substantially different from anything published. Not under review elsewhere at any time it is considered here, which, for a major revision, can include months between cycles.

## References

Each checked against the publisher. Fabricated citations are named in the call as a ground for desk rejection. RFCs, API documentation, and source files: give version and date.

## Output

```text
[Middleware related] contract table rows <n>: rival, product, ancestor, ours
[Same contract] <systems> -> must be measured
[Ancestor] <x>, what is new since
[Self-references] essential only <n>, third person, no preprint of this paper
[Public name] absent from PDF, figures, listings, repository
[Opened] <n of n>
```

## Reverify each cycle

- Preprint and self-reference rules.
