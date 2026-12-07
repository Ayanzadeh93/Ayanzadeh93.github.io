---
name: csf-related-work
description: Use when positioning a CSF paper against earlier definitions and verification results, citing own prior work under double-blind rules, and verifying references. Does not invent literature.
---

# CSF related work

## Compare definitions formally, not by adjective

For security foundations, novelty often rests on how your definition relates to older ones. Give a small table or lattice: implies, implied by, incomparable, with a witness program for each non-implication. Illustration:

| Existing notion | Relation to ours | Witness |
|---|---|---|
| Notion A (termination-insensitive) | ours is strictly stronger | loop on a secret |
| Notion B (possibilistic) | incomparable | scheduler example |

Each cell is a claim; prove it or mark it as conjectured.

## Where to search

CSF and its workshop predecessor over three decades (old results are often reinvented), Journal of Computer Security, S&P, CCS, POPL, PLDI, CAV, ITP, CRYPTO for computational notions, PETS for privacy. Follow citations backward from two or three classics in your sub-area until the definitions stop changing.

## Cite the old name

The same property appears under several names across communities. List the synonyms once, and a reviewer who knows another one will not think you missed it.

## Own work under double-blind

The call requires omitting names and institutions and citing your own related work in the third person. The FAQ adds useful detail:

- Do not rename a system just to hide a link to your earlier papers.
- Extending your own workshop paper: cite it openly, preferably with a different title for the new submission.
- There is rarely a good reason to anonymize a citation; one case is closely related work also under review. Ask the chairs when unsure.
- Never drop an important background reference for the sake of anonymity.

FAQ: https://csf2027.ieee-security.org/faqdoubleblind.html

## Overlap

Submissions must not substantially overlap with published work or with a simultaneous submission to a journal or a proceedings venue. If you have a parallel paper, state the boundary in one paragraph.

## References must be real

The call says submissions with hallucinated references are desk rejected. For each entry, open the record, check authors, title, venue and year, and confirm the cited theorem is there with the hypotheses you describe. Old technical reports and theses need a traceable location.

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext not installed"; exit 1; }
pdftotext paper.pdf - 2>/dev/null | sed -n '/R *EFERENCES/,$p' | grep -cE '^ *\[[0-9]+\]'
```

The count is the number of entries you owe a check; compare it with your ledger.

## Output

```text
[Notions compared] <n>, proofs or witnesses: <n>
[Synonyms] <list>
[Own work] third person; open citations: <list>
[Ledger] <checked>/<entries>
```

## Reverify each cycle

- Anonymity FAQ answers and overlap wording.
