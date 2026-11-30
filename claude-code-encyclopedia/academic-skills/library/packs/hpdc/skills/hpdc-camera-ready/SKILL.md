---
name: hpdc-camera-ready
description: Use after HPDC acceptance. Spends the extra page on feedback, restores names and systems, and prepares the ACM publishing steps. Does not add new claims.
---

# HPDC camera-ready

Use this from the acceptance message. Its instructions win over this page. The 2027 camera-ready date was not announced when this was read.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

## The extra page

Accepted papers may use one additional page to take in reviewer feedback. Allocate it before typing:

1. Requests that change how a result is read.
2. Missing setup facts.
3. A limitation reviewers had to find themselves.
4. Related work they named.

It is not for the experiment that finished in March. If a reviewer asked for exactly that run, include it and say it was added. Otherwise leave it out.

## Undo the anonymity

- Author block in place of the paper ID. The list and order must be the accepted ones, as it cannot change.
- Remove the paper-type line from the title if the instructions say so. Do not guess: ask, because it was part of the accepted title.
- Real names for the machine, the tool, and the center. Search each alias you invented.
- Third-person self-citations may become first person. Anonymous entries become full references.
- Acknowledgements with the exact wording your funder and computing center require. Centers often count these.
- Real repository links, opened from a browser with no login.

```bash
# Put every alias you used in aliases.txt, one per line, then look for leftovers.
pdftotext final.pdf - | grep -nFf aliases.txt || echo "no alias left"
pdftotext final.pdf - | grep -nEi 'anonymi[sz]ed|blinded|omitted for review|paper #' || true
```

## Publishing

Open access. If the corresponding author's institution is in ACM Open the fee is covered. Otherwise the 2027 subsidized charge on the call is $500 for ACM or SIG members and $750 for others, with waivers. Decide the corresponding author with that in mind and before the rights form.

Every author needs an ORCID. Descriptions on figures help readers who cannot see them. The call asks for best efforts on visual and colour-blind access.

## Promise check

If the introduction said "available upon acceptance", it is now. Release, archive, and cite it. If that has become impossible, tell the chairs rather than editing the sentence away.

## Faults found here

| Fault | Effect | Fix |
|---|---|---|
| Alias left in a figure | Confusing and embarrassing | Regenerate from source, not by hand |
| Author added | Not allowed | Acknowledge them |
| New headline number | Unreviewed | Restore the reviewed one |
| Center not thanked | Breach of the allocation's terms | Copy its text |

## Output

```text
[HPDC camera-ready] pages <n> of 12 · requests met <n of n>
[Authors] identical to accepted: yes/no · ORCID <n of n>
[Aliases left] <none or list>
[Artifact promise] kept at <link> / raised with chairs
[Fee] ACM Open / $<amount> / waiver
```

## Reverify each cycle

- The date, the extra page, the fee, and title instructions.
