---
name: asiaccs-topic-selection
description: Use when deciding whether security work fits AsiaCCS, in which of seven tracks, and as regular or SoK paper. Tests for a real-world security claim. Does not check format.
---

# AsiaCCS topic selection

Use this before HotCRP. A wrong track sends the paper to people who do not know the area, and the form takes one choice only.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

## The adversary sentence

"Someone who can ___ wants to ___. Today they succeed because ___. After this paper, ___." Four blanks, concrete. The call wants real-world security and privacy, accessible and compelling to general security researchers. It says that purely theoretical submissions, such as cryptography with no security application, are not encouraged, and the same for work focusing primarily on blockchains or machine learning.

So a paper on a faster proof system needs a system that becomes possible. A paper on model robustness needs an attacker who benefits. A paper on a ledger needs users harmed or protected.

## Seven tracks

| Track | Takes | Common misfiling |
|---|---|---|
| Software security, formal methods, languages | Bugs, fuzzing, analysis, hardening | "We use an LLM to find bugs" belongs here, not in AI |
| Web and network | Protocols, browsers, measurement of them | Phishing studies about people go to usability |
| Usability and measurement | People, practices, ecosystems | Pure network scans |
| AI security | Security and privacy **of** AI systems | AI **for** security in a domain |
| Hardware, side channels, CPS | Microarchitecture, embedded, vehicles, plants | Firmware bugs without hardware aspect |
| Applied crypto, blockchain, distributed | Cryptography in use | Theory |
| Privacy and anonymity | Tracking, inference, anonymity | Machine learning privacy with no real setting |

The AI rule is explicit in the call: papers leveraging AI for a domain go to that domain's track. The chairs may move a paper.

## SoK

Title begins "SoK:", and a box is ticked. Accepted for value to the community. A survey without insights that evaluate, systematize, and contextualize is rejected. Test: is there a table that nobody had, and does it change what someone should do next?

## Which round

| | First round | Second round |
|---|---|---|
| Paper | 21 August 2026, passed | 11 December 2026 (AoE) |
| Can get major revision | Yes, a small number | Not described |
| Rejected may return | Not in the second round | |

## Neighbours

USENIX Security, CCS, S&P, NDSS for larger claims. ACSAC for applied and deployed. ESORICS, RAID, EuroS&P, DIMVA. PETS for privacy. SOUPS for people. CHES for hardware crypto. PKC and Asiacrypt for theory.

## Output

```text
[AsiaCCS fit] regular / SoK / elsewhere <venue>
[Adversary] can <x>, wants <x>, succeeds because <x>, after us <x>
[Track] <one of seven>, because reviewers know <x>
[Discouraged kind?] theory / blockchain / ML: no / yes -> reframed as <x>
[Round] second, 11 Dec / next year
[SoK table] <what it changes>
```

## Reverify each cycle

- Tracks, the discouraged kinds, and dates.
