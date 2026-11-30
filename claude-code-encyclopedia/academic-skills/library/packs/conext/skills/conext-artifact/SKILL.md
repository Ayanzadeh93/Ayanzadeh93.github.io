---
name: conext-artifact
description: Use when promising, packaging, or submitting a CoNEXT artifact. Separates the summary every releasing paper needs from the optional ACM badges with an early opt-in. Does not log experiments.
---

# CoNEXT artifact

Use this twice: before submission for the promise, after acceptance for the package.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

The call links an artifact submission page. When this was read on 29 November 2026 that page did not load (404), so its deadline and steps are not stored here. Try again, and ask the chairs if it is still missing: https://conferences.sigcomm.org/co-next/2027/#!/artifact-submission

## Two separate commitments

| | Release | Badges |
|---|---|---|
| Who | Any paper that plans to share | Authors who opt in |
| When decided | In the submission | Before the paper deadline |
| Written where | Appendix summary | HotCRP opt-in, then the artifact committee |
| Checked | Availability, at camera-ready | By the reproducibility committee |
| If missed | A broken promise at camera-ready | Not eligible, and it cannot be added |

Opt in when unsure. Opting in costs nothing until acceptance. Not opting in closes the door.

## Write the summary to survive a check

Name things: "The kernel module, the emulation scenarios, the scripts for figures 4 to 9, and the anonymized flow records of section 5, under a permissive licence, in a public archive." Leave out what your operator has not agreed to. A modest promise kept is better than a generous one withdrawn.

Keep it anonymous. You are encouraged to say code will be made available, and forbidden to point at a repository that identifies you.

## Package for a stranger with one laptop

1. **Emulated path.** A container or VM where one script builds the topology and draws one main figure in under 30 minutes. Say how it differs from your testbed.
2. **Testbed path.** Wiring diagram, NIC and switch models, firmware, and the exact cables where they matter.
3. **Analysis path.** Raw results to figures, with no network at all. This one always works, so test it first.

Kernel work needs a full image, as modules break between minor versions. Switch programs need the compiler version, and if it is licensed, the compiled output and expected tables. Simulators need the patch against a named release.

## Data

Give schema, units, time zone, collection points, what was removed, and terms of use. Include a tiny sample that loads in a second. Check re-identification with someone who did not collect it.

## Live measurement

Nobody can rerun last March's Internet. Provide the raw results, the collection code with a dry-run mode that sends nothing, and the analysis. Do not ship a scanner that starts probing when someone types `make`.

## Failures seen by evaluators

| Symptom | Prevention |
|---|---|
| Works only as root on your kernel | VM image with that kernel |
| Emulated rates too low on a laptop | Scale scenario to rates it can hold, and say so |
| Addresses in logs | Same transform as the paper, checked by search |
| Hour-long build | Ship binaries beside the source |

## Output

```text
[CoNEXT artifact] release promised: yes/no · badge opt-in done: yes/no, date
[Summary] <items, licence, place> · anonymous: yes/no
[Paths] analysis <min> · emulated <min> · testbed <what is needed>
[Data] schema, terms, sample, privacy check: <ok or open>
[Unshareable] <item, reason>
```

## Reverify each cycle

- The opt-in moment and the artifact committee's own deadline and page.
