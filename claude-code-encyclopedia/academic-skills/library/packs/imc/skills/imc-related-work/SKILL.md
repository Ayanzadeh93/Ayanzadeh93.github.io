---
name: imc-related-work
description: Use when relating an IMC paper to earlier measurements by vantage, time, and rule, handling extended and previously rejected versions, and producing a verifiable reference file. Does not measure.
---

# IMC related work

Use this twice: for design, and for text.

Call: https://conferences.sigcomm.org/imc/2027/cfp/ · Instructions: https://conferences.sigcomm.org/imc/2027/submission-instructions/

## Put numbers side by side

Earlier measurements are data points. Make one table with your own row in it:

| Study | When | Vantage | Population | Rule | Value | Comparable? |
|---|---|---|---|---|---|---|
| <2016 census> | Mar 2016 | 1 university | all IPv4 | answers SYN-ACK | 3.9% | No: rule |
| <2021 update> | Jun 2021 | 4 clouds | list of 1 M | handshake completes | 7.2% | Partly: list |
| This paper | Mar 2027 | 6 clouds, 40 homes | list of 1 M | handshake completes | 11.4% | |

The last column protects from the sentence "adoption has tripled". If possible recompute an old value with your rule, or yours with theirs. Print both.

## Where the rule came from

Most measurement techniques are older than they seem: alias resolution, off-path probing, cache snooping, TTL tricks, passive DNS. Give the origin, the first use, and the variant you use. If you changed a threshold, say why.

Look also outside: operator mailing lists, RIPE and NANOG talks, Internet-Drafts, vendor blogs, regulator reports, hacker conferences. Practitioners often saw it first. Citing them is fair and raises trust.

## Replicability papers

Structure the section as a ledger: claim, their evidence, your evidence, verdict (holds, held then, does not hold, cannot be tested), reason. Contact the authors early and report it neutrally.

## Extended versions

Full papers that extend a published short or preliminary paper, IMC short papers included, are considered. Reviewers first ask if there is a delta, and if so consider the work as a whole as novel. Refer to the earlier paper as that of other researchers.

## Earlier rejected versions

You declare if a previous version went to IMC or another ACM conference. For rejected papers provide a concise list of the key issues raised and, in about a sentence each, how you addressed them or why you see it otherwise. Reviewers receive it **after** they complete their reviews. Anonymous. Write it so that someone who read the old draft sees movement.

## References that can be checked

Upload the `.bbl` (or plain-text references for Word). It can be used if doubts about validity arise.

```bash
B=paper.bbl; test -s "$B" || { echo "STOP: $B is missing or empty"; exit 1; }
echo "entries: $(grep -cE '\\bibitem|\\entry\{' "$B")"
grep -oE '10\.[0-9]{4,9}/[^ }]+' "$B" | sed 's/[.,]$//' | sort -u > dois.txt; echo "DOIs: $(wc -l < dois.txt)"
while read -r d; do c=$(curl -sL -o /dev/null -m 20 -w '%{http_code}' "doi.org/api/handles/$d"); [ "$c" = 200 ] || echo "NOT REGISTERED ($c): $d"; done < dois.txt
grep -nE 'accessed|visited' "$B" | head -3
```

Web sources have an access date and an archived copy. Measured pages change, and that is your field.

## Output

```text
[IMC related] comparable table rows <n>, recomputed <n>
[Origin of technique] <x>, changed <what>
[Operators' sources] <n>
[Extended from] <paper, third person> / none · [Rejected before] summary <n points> / none
[.bbl] entries <n>, unregistered DOIs <none>, web archived <n of n>
```

## Reverify each cycle

- The rule on extensions and what is uploaded.
