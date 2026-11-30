---
name: issta-artifact
description: Use when preparing ISSTA data for review and, after acceptance, for archive and artifact evaluation. Makes one number reachable in an hour. Does not state badge rules that 2027 has not published.
---

# ISSTA artifact

Use this in two phases.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Status

The 2027 call encourages accepted authors to prepare a submission for artifact evaluation and expects replicability studies to do it, with Results Reproduced as a possible badge. It links to the page of 2026. No 2027 page with dates or form existed on 30 November 2026. Treat 2026 as orientation only, and start at the call.

## Phase 1, January: for a reviewer with an hour

They want to see: the tool is real, the number is computed, triage was done. Offer in the first lines of the README:

```text
1 minute   open triage/reports.csv: 214 reports, verdict and reason for each
5 minutes  make table2     recomputes Table 2 from raw runs (no network, 2 GB)
20 minutes make fault      builds the subject of Listing 1, runs the tool, finds the fault
```

Nothing else matters as much. Full experiments come after that as "days".

Anonymous: container registry, commit authors, package names, licence holder, paths in logs, e-mails in copied bug reports, **links to issues you filed**. Replace issue links by ids with a private mapping.

```bash
A=artifact; test -d "$A" || { echo "STOP: no $A folder"; exit 1; }
grep -RInE 'github\.com/[^/]+/[^/]+/(issues|pull)/[0-9]+|bugzilla|show_bug\.cgi|CVE-20[0-9]{2}-[0-9]+' "$A" | head -5 && echo "LOOK: reports and CVEs lead to the reporter"
grep -RInEi 'Copyright|maintainer|author *=|/home/[a-z]|/Users/[A-Za-z]|ghcr\.io/|docker\.io/' "$A" | head -10
grep -RIlE 'sk-[A-Za-z0-9]{20}|api[_-]?key *[=:] *["'"'"'][A-Za-z0-9]' "$A" | head -3 && echo "LOOK: API key"
find "$A" -name .git -maxdepth 4 | head -2
test -s "$A/README.md" && head -20 "$A/README.md"
```

## Phase 2, after acceptance: for people in five years

Archive: zenodo.org, figshare.com, softwareheritage.org, osf.io, or institutional. Data under CC0 or CC-BY 4.0, software under an open source licence. Built subjects included, subject to their licences. Model responses for replay. DOI into the Data Availability section.

Reuse: how to add a subject, an oracle, a generator. A test for each. A small example that does **not** find anything, with explanation, so that people can distinguish "nothing found" from "does not work".

## Harm

Unfixed vulnerabilities: report, wait, withhold the input, share the class. Say until when. Tools that attack services by default need a switch that is off.

## Replicability studies

Point out which artifacts the study builds on, their versions, your changes as patches. Submit the result for evaluation.

## Output

```text
[ISSTA artifact] phase 1: minutes <1, 5, 20> tested by <who>
[Identity] registries, commits, issues, CVEs, keys: clean
[Frozen at deadline] commit <x>
[Phase 2] archive <x>, licences <x>, DOI <x>
[Reuse] subject / oracle / generator, example without finding
[Withheld] <inputs, until>
```

## Reverify each cycle

- The artifact call when it appears.
