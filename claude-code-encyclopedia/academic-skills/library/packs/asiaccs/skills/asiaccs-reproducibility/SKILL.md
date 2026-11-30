---
name: asiaccs-reproducibility
description: Use when recording AsiaCCS experiments involving exploits, live systems, malware, or users. Keeps evidence safe, dated, and shareable in part. Does not decide what to release.
---

# AsiaCCS reproducibility

Use this from the first probe.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

## A log that may be read by a lawyer

Security work touches other people's systems. Each action on a system that is not yours gets a line **before** it is done:

```text
UTC time | operator | target (owner, permission basis) | action | stop condition | result | data obtained | data deleted on
```

Permission basis: own device, written permission, bounty terms (saved copy with date), public service within its terms, ethics approval number. A blank in this column means do not proceed.

## Disclosure file

One per issue: found, reproduced, reported to whom by which channel, acknowledgement, deadline agreed, fix version, identifier, credit, public date. Keep mails. The ethics appendix is written from this file, and the rebuttal too: "did you disclose?" comes from at least one reviewer.

## Samples and exploits

Encrypted archive, access list, hash list outside it. Never in the main repository. A build that produces the exploit from parts which are harmless alone is easier to share later. Malware: family, source, first seen, sandbox version, network policy during runs.

```bash
# snapshot of the analysis machine; run in the isolated network
D=env/$(date -u +%Y%m%dT%H%M%SZ); mkdir -p "$D"
uname -a > "$D/kernel"; cat /proc/cpuinfo 2>/dev/null | grep -m1 -E 'model name' > "$D/cpu"
grep -m1 microcode /proc/cpuinfo >> "$D/cpu" 2>/dev/null || true
for f in /sys/devices/system/cpu/vulnerabilities/*; do [ -e "$f" ] && echo "$(basename "$f"): $(cat "$f")"; done > "$D/mitigations"
cat /proc/cmdline > "$D/cmdline" 2>/dev/null || true
(dpkg -l || rpm -qa) > "$D/packages" 2>/dev/null || true
git rev-parse HEAD > "$D/commit" 2>/dev/null; git diff > "$D/dirty.patch" 2>/dev/null || true
```

For side-channel results `mitigations` and microcode are half of the result.

## Targets change

Websites, apps, firmware, and models are updated in the middle of the study. Save what you tested: the page archive, the package file with hash, the firmware image, the model identifier with date and full replies. "Version current in October" is not a version.

## Trials

Seed, attempt number, outcome, time, and reason for failure. Report all attempts. Success rates without denominators are the first thing asked.

## People's data

Minimal, encrypted, coded, with a deletion date. Transcripts scrubbed before analysis leaves the approved machine.

## Output

```text
[AsiaCCS record] actions logged <n>, permission basis complete: yes/no
[Disclosure] issues <n>: acknowledged <n>, fixed <n>, public <dates>
[Targets saved] files and hashes <n>, models with dates
[Environment] microcode, mitigations, packages saved
[Trials] all attempts kept, denominators known
[Sensitive] encrypted, access <n people>, deletion <date>
```

## Reverify each cycle

- Disclosure dates against the publication date.
