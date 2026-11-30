---
name: imc-artifact
description: Use when preparing data, code, and platform access promised in an IMC Open Science section, through shepherd verification and the community contribution award. Balances sharing with harm. Does not collect.
---

# IMC artifact

Use this after the declaration at submission, which is a promise: accepted papers are shepherded to make sure that promised artifacts exist.

Call: https://conferences.sigcomm.org/imc/2027/cfp/ · Instructions: https://conferences.sigcomm.org/imc/2027/submission-instructions/

## What measurement researchers need from each other

1. **Data at the level of the claim**: one row per thing counted, with the label and the rule version.
2. **The collector**, runnable at small scale against hosts you own.
3. **The rules with their tests.**
4. **The lists and mappings** of the day, or a way to obtain them.
5. **The gaps.** A file of outages. Others will otherwise find them as discoveries.

Data sets without 5 have caused published errors.

## Levels

| Level | Contains | For |
|---|---|---|
| Open | Aggregates, code, tests, synthetic sample | Everyone |
| On request | Pseudonymized rows under agreement | Researchers, with a contact who will exist in five years |
| On site | Raw | Verification by visit, or query by you |
| Deleted | Payloads, identifiers | Date of deletion stated |

Assign each file a level and the reason. Pseudonymizing addresses by hashing is reversible for IPv4: use a keyed or prefix-preserving scheme and destroy the key, or truncate. Check if rows can be joined with public data to find a person or a vulnerable machine.

## Dual use

A list of vulnerable hosts is a weapon. Release after repair, or as counts, or delayed. Say which. The collector may need a safety: default rate, refusal to scan without a contact string, own-prefix only.

```bash
A=artifact; test -d "$A" || { echo "STOP: no $A folder"; exit 1; }
for f in README.md LICENSE GAPS.md DATASHEET.md; do test -s "$A/$f" || echo "missing $f"; done
grep -RIoE '\b([0-9]{1,3}\.){3}[0-9]{1,3}\b' "$A" | grep -vE ':(10\.|127\.|192\.168\.|192\.0\.2\.|198\.51\.100\.|203\.0\.113\.|0\.0\.0\.0|255\.)' | sort | uniq -c | sort -rn | head -5
grep -RIoE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' "$A" | sort -u | head -5
grep -RIlE 'api[_-]?key|secret|BEGIN (RSA|OPENSSH) PRIVATE' "$A" | head
find "$A" -name '*.pcap*' -o -name '*.warc*' | head -3
```

Each address, mail, and capture that this prints needs a decision. An empty output is not proof: look at ten files yourself.

## In review

Artifact submission is not required with the paper. A link in the paper has to be anonymous, and an access log of reviewers must not exist.

## Camera-ready

Provide links to dataset, scripts, and other artifacts. Archive with a version and DOI. For the **Community Contribution award** data or source must be public, or a software artifact accessible and usable by the public, **at the camera-ready deadline**. You say on the submission form that you are eligible, so tick it in April and not in September.

The call refers to ACM's badge definitions in the context of replication. It does not describe a badge evaluation.

## Output

```text
[IMC artifact] declared full / partial / none
[Files by level] open <n>, request <n>, site <n>, deleted <n>
[Pseudonymization] <scheme>, join attack tried <result>
[Dual use] <release rule>
[GAPS and datasheet] present
[Community award] eligible <y/n>, public by camera-ready
[Shepherd checklist] promised <n>, delivered <n>
```

## Reverify each cycle

- Award condition and whether an evaluation committee exists.
