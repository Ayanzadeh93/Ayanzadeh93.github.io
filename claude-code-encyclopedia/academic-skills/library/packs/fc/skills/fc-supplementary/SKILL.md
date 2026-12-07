---
name: fc-supplementary
description: Use when deciding what goes into appendices, an extended online version or linked material for a Financial Cryptography submission, given that reviewers need not read appendices and short papers may have none. Does not upload.
---

# Financial Cryptography supplementary

## What FC27 allows

| Category | Appendices | Counted in the limit |
|---|---|---|
| Regular | allowed | no |
| SoK | allowed | no |
| Short | not allowed | not applicable |

Committee members are not required to read appendices, so the paper should be intelligible without them. The call also warns that a total page restriction may apply to the printed proceedings version of regular and SoK papers. The pages read do not describe a separate supplementary upload.

Source: https://fc27.ifca.ai/cfp.html

## What belongs where

| Material | Body | Appendix | Outside the PDF |
|---|---|---|---|
| Threat model, definitions, theorem statements | yes | | |
| Proof idea and hardest step | yes | | |
| Routine hybrid arguments, case analysis | | yes | |
| Headline measurements and detection rule | yes | | |
| Full per-protocol tables, extra plots | | yes | |
| Survey instrument or interview guide | summary | yes | |
| Source code, large data | | | anonymous archive |
| Disclosure and ethics discussion | yes | longer timeline | |

Ethics discussion stays in the body: the ethics page expects the submitted version to discuss disclosure steps and harm mitigation in detail, and a reader who skips appendices must still see it.

## Short papers

Eight pages plus references, nothing after. If a proof does not fit, either the contribution is larger than a short paper, or you state the result with a sketch and say the full proof will follow in an extended version. A link to a long document containing the missing argument invites the reviewer to judge the paper as incomplete, because they need not follow it.

## Anonymous linked material

- Use a host that shows no account name, no organisation and no commit history.
- Strip author strings from manifests, licences and notebook metadata.
- Contract deployer addresses can identify you through funding trails. Do not link a deployment funded from a known lab wallet.
- Test the link from a logged-out browser.

```bash
D=supplement
[ -d "$D" ] || { echo "STOP: no folder $D"; exit 1; }
grep -rniE '(@[a-z0-9.-]+\.(edu|ac\.[a-z]{2}|org|com))|/home/[a-z]+|/Users/[A-Za-z]+|0x[0-9a-fA-F]{40}' "$D" || echo "no mail, home path or address found"
find "$D" -name .git -type d
```

Review every hit; an address in a test fixture may be harmless, a deployer address may not be.

## Output

```text
[Category] <x> -> appendices allowed: yes / no
[Body self-sufficient] yes / claims that depend on appendix: <list>
[Linked material] none / <host>, anonymity checked
[Extended version] planned where, when
```

## Reverify each cycle

- Appendix rules per category and any print-length cap.
