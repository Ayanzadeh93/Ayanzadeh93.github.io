---
name: fc-artifact
description: Use when preparing code, contracts, datasets or proof scripts to accompany a Financial Cryptography paper, including dual-use attack material. Packaging advice. Does not claim badges or submit to an evaluation.
---

# Financial Cryptography artifact

## No artifact track found

The pages read on 2026-12-07 do not describe an artifact evaluation, badges or an artifact deadline for FC27. Do not promise a badge. Release is your choice and your responsibility.

Sources: https://fc27.ifca.ai/cfp.html · https://fc27.ifca.ai/

## Minimum package

```text
README.md      what claim each script supports, hardware, time, expected output
LICENSE        chosen before release
env/           lock file or container recipe
src/           the construction, detector or simulator
data/          sample plus manifest for the full set
scripts/run_quick.sh    minutes
scripts/run_full.sh     the paper's numbers, with stated duration
```

Map claims to commands in the README:

| Paper item | Command | Time | Needs |
|---|---|---|---|
| Table 2 | scripts/run_full.sh bench | hours | stated cores |
| Figure 4 | scripts/run_full.sh market | minutes | data sample |

## Attack code is a choice with consequences

Ask before publishing: does this give someone a working theft tool against a system still unpatched? Options, from most to least open: full release after fixes deploy; detector and test harness without the exploit; exploit against a deliberately vulnerable toy; release on request to researchers. Say in the paper which you chose and why. This ties to the 45 to 90 day disclosure window on the ethics page: code release counts as publication of the flaw.

## Keys and endpoints

Search for private keys, seed phrases, API keys and node URLs with credentials before any release.

```bash
[ -d . ] && grep -rnIE 'PRIVATE KEY|mnemonic|seed phrase|api[_-]?key|0x[0-9a-fA-F]{64}' . --exclude-dir=.git || echo "no obvious secrets; still read the config files"
git log --all -p 2>/dev/null | grep -nE 'PRIVATE KEY|mnemonic|api[_-]?key' | head
```

A 32-byte hex string is often a transaction hash, so inspect before deleting. A key that ever entered history must be treated as leaked and rotated.

## Anonymous at submission

Remove names from package metadata, import paths, container labels and notebook outputs. Do not use your project's public name if it is searchable to your group.

## Output

```text
[Release level] full / partial / on request / none, reason
[Claims covered] <tables and figures>
[Dual use] assessed: <decision>
[Secrets scan] clean / <hits>
[Anonymised] yes / no
```

## Reverify each cycle

- Whether an artifact process has been added.
