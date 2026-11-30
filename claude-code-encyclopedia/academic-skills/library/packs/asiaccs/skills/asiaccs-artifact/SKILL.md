---
name: asiaccs-artifact
description: Use when preparing the anonymous artifact that AsiaCCS asks for at submission through the Open Science appendix. There is no formal artifact evaluation. Does not alter results.
---

# AsiaCCS artifact

Use this weeks before the deadline, as the link belongs in the submission and has to work through the whole review.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

## What the call says

- Every submission has an Open Science appendix, at most half a page. Failure to provide it is a ground for desk rejection.
- If claimed contributions rely on artifacts (code, models, data): an anonymous link, for example through https://anonymous.4open.science/. The appendix may simply consist of the link.
- If they do not, or for valid reasons, say so explicitly.
- Artifacts stay accessible during the whole review.
- No formal artifact evaluation in 2027. Public release at acceptance is strongly encouraged.
- Malware embedded in artifacts, or attempts to disrupt review, are grounds for desk rejection.

## Dual use

Decide per component: release now, release after the fix, release on request, never. A table in the README, with reasons. Reviewers accept withheld exploit code when the rest lets them judge. They do not accept "sensitive" for everything.

| Component | Now | After fix | Request | Never | Reason |
|---|---|---|---|---|---|
| Detection tool | x | | | | |
| Crafted inputs, defanged | x | | | | |
| Full exploit chain | | x | | | Vendor date |
| Victim data | | | | x | People |
| Samples of malware | | | x | | Hash list now |
| Study transcripts | | | | x | Consent. Codebook now |

Anything executable and harmful is clearly marked, in an encrypted archive, not run by any script, and described. A reviewer who double-clicks must not be harmed, and an antivirus quarantine must not make the link "broken".

## Anonymous copy

```bash
W=$(mktemp -d) && git archive HEAD | tar -x -C "$W" && cd "$W" && pwd
grep -RInEi 'cve-[0-9]{4}-[0-9]+|@[a-z0-9.-]+\.(edu|ac\.[a-z]{2}|com|org)|hackerone|bugcrowd|acknowledg' . | head -20
grep -RInE '/home/|/Users/|C:\\Users|AKIA[0-9A-Z]{16}|BEGIN (RSA|OPENSSH|EC) PRIVATE KEY|xox[bp]-|ghp_[A-Za-z0-9]{20,}' . | head -20
find . -type f \( -name '*.pcap*' -o -name '*.har' -o -name '*.mem' -o -name '*.db' \) | head
```

Captures, browser logs, memory images, and databases contain cookies, addresses, and names. Open each listed file. CVE numbers point to advisories that credit you.

## For a reviewer with twenty minutes

Top of the README: what is here, what is not and why, and one command that shows a main claim without touching any outside system. A recorded run for what needs special hardware.

## After acceptance

Replace by a permanent deposit with DOI. Revisit the table when fixes ship. Leave a contact address that outlives a student.

## Output

```text
[AsiaCCS artifact] appendix: link / reason
[Table] now <n>, after fix <n>, request <n>, never <n>
[Safe to open] nothing executes by default, archives marked
[Anonymous] CVEs, credits, captures, keys checked
[Twenty-minute path] <command>, no outside contact
[Live until] end of review · [Release] <date>
```

## Reverify each cycle

- The Open Science rule, and whether evaluation is introduced.
