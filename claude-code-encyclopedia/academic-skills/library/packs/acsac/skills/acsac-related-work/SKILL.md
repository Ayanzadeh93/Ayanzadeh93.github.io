---
name: acsac-related-work
description: Use when comparing ACSAC work with research, products, and practice, including R+R originals. Judges by deployability as well as effect. Does not evaluate.
---

# ACSAC related work

Use this for comparison and citations.

Call: https://www.acsac.org/2026/submissions/papers/

## Three shelves

**Research.** Closest mechanisms. ACSAC, USENIX Security, NDSS, CCS, S&P, RAID, AsiaCCS, ESORICS, plus LASER and CSET for methods.

**Products and open source.** What an operator would use today: built-in features, EDR, scanners, rule sets, cloud controls. Version and configuration. An academic defence that is beaten by a checkbox in the operating system will not survive review here.

**Practice.** Standards, hardening guides, incident reports, exchange among defenders, case studies of former ACSACs (talks are online). They show what people do, and why not something better.

## Columns for applied work

| Approach | Stops | Needs (privilege, hardware, data) | Breaks | Run by | Maintained | Evidence from real use |
|---|---|---|---|---|---|---|

Fill "maintained" honestly for academic tools. A tool without commits for four years is a baseline for ideas, and the checkbox is the baseline for effect.

## R+R citations

The original in detail: claims numbered as you will test them, artifact version, settings. Contact the authors early, and record what they said without identifying yourself in the paper in a way that breaks anonymity: writing to them reveals you to them. If they might review, ask the chairs how to proceed. Earlier reproductions by others, too.

## Blind rules

Third person for your own work, as if someone else's. In the rare case it is impossible, anonymize the reference **and notify the program chairs**. Repositories: no author information in content or history.

## Overlap

No substantial overlap with published work or with work under review at venues with proceedings.

## Advisories and CVEs

Yours identify you. Describe without numbers in review. Others' may be cited normally.

## References and models

Invented references appear in papers where a model assisted. Authors bear full responsibility, and irresponsible use can lead to desk rejection. Open every entry.

## Output

```text
[ACSAC related] research <n>, products <n with version>, practice <n>
[Columns] needs, breaks, run by, maintained: filled
[Checkbox baseline] <the built-in alternative>
[R+R] claims numbered <n>, authors contacted <how>, chairs asked: yes/no
[Own work] third person / anonymized and chairs told
[References opened] <n of n>
```

## Reverify each cycle

- Anonymized reference rule and overlap rule.
