---
name: raid-artifact
description: Use when preparing tools, datasets, traces or exploit code to release with a RAID paper, including anonymity at submission and dual-use limits. Packaging guidance. Does not assume artifact badges.
---

# RAID artifact

## Encouraged, not badged

The 2026 call particularly encourages papers that provide public access to new tools or datasets and strongly encourages release whenever possible. The pages read on 2026-12-07 describe no artifact evaluation committee and no badges.

Sources: https://raid2026.org/call.html · https://raid2026.org/committees.html

## Make the release part of the contribution

If a dataset or tool is a claimed contribution, have it ready at submission through an anonymous link, with a statement of what will be public on acceptance and when.

## Package by type

| Type | Include | Watch for |
|---|---|---|
| Detector | code, model weights, feature extractor, split definition | training data licences |
| Dataset | datasheet, collection method, label procedure, known flaws | personal data in payloads |
| Scanner or crawler | rate limits on by default, opt-out handling | reuse as an attack tool |
| Exploit | vulnerable test image, safeguards | unpatched deployed targets |

## A datasheet in brief

```text
What:        records, size, time span
How:         vantage point, tooling, filters
Labels:      source, agreement, error estimate
Removed:     personal and sensitive fields, how
Biases:      what the sample over- and under-represents
Access:      open / on request with terms; contact after review
```

## Anonymous staging

Use a fresh account or an anonymising mirror; remove commit history, package author fields, domains of your institution, test host names and API tokens.

```bash
R=release
[ -d "$R" ] || { echo "STOP: no folder $R"; exit 1; }
grep -rnIiE 'BEGIN [A-Z ]*PRIVATE KEY|api[_-]?key *[=:]|password *[=:]|\.edu\b|\.ac\.[a-z]{2}\b|/home/[a-z]|/Users/' "$R" | head -40
find "$R" \( -name '*.pcap*' -o -name '.git' -o -name '*.exe' -o -name '*.apk' \)
```

Packet captures and binaries deserve a manual look each.

## Dual use

Decide with the disclosure status in hand: publish after fixes, publish a detection-only version, or share on verified request. Write the choice and reason in the paper's ethics section.

## Quickstart a stranger can finish

One container, one command, a small input, expected output and the runtime. Then a separate path for the full results with their hardware needs.

## After acceptance

Swap the anonymous link for a versioned public one before the camera-ready date, tag the commit used for the paper, and state a maintenance contact. If release slips, say so honestly in the final text rather than leaving a dead link.

## Output

```text
[Release] tool / data / both / none, with reason
[Anonymous link] ready and tested / not
[Dual-use decision] <x>
[Datasheet] complete / gaps
[Quickstart time] <minutes>
```

## Reverify each cycle

- Whether artifact evaluation appears in the next call.
