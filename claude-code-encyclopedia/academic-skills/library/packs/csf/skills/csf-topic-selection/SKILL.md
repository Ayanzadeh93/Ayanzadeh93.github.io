---
name: csf-topic-selection
description: Use when asking whether a security or privacy result is foundational enough for CSF, whether it is a regular, SoK or challenge paper, and how it compares with S&P, CCS, POPL, CAV or CRYPTO. Does not write it.
---

# CSF topic selection

CSF, in its 40th edition for 2027, grew from a 1988 workshop on the foundations of computer security. It looks for formal security models, relationships between properties and defences, principled techniques and tools for designing and analysing mechanisms, and their use in practice.

Call: https://csf2027.ieee-security.org/cfp.html

## The foundation test

The call says papers lacking foundational aspects risk desk rejection without further evaluation, and invites authors in doubt to ask the program chairs. Test the draft by completing: "We define ___, and prove (or mechanically check, or decide) that ___ under adversary ___." Three blanks you can fill from the paper pass. A new exploit with measurements, however striking, fills none of them.

## Signals of foundation

| Present | Weak substitute |
|---|---|
| A security definition with a stated attacker | A list of attacks the system stops |
| A theorem relating two properties | Informal argument that A is stronger |
| A verification method with soundness | A scanner with found bugs |
| A model that explains a class of failures | One failure described well |
| An impossibility or complexity result | "This seems hard" |

## Topics the call spreads across

Access control, information flow, protocols, language-based security, privacy, electronic voting, hardware and embedded security, smart contracts, computer-aided cryptography, security of machine learning, usable and socio-technical security, and more; the list is explicitly open.

## Three kinds of paper

- **Research.** New results.
- **SoK.** Systematizes, reformulates or evaluates work in one established, significant topic and must add insight; a survey without new insight is not appropriate. Areas still lacking robust foundations are particularly welcome. Title starts with "SoK:" and a form checkbox is ticked.
- **Challenge or vision.** Raises fundamental open questions; encouraged by the call.

## Neighbouring venues

| If the heart is | Consider |
|---|---|
| Attacks, measurements, deployed systems | IEEE S&P, USENIX Security, CCS, NDSS, EuroS&P |
| A type system or semantics where security is one example | POPL, PLDI, ICFP |
| A verification algorithm of general use | CAV, TACAS |
| New cryptographic constructions and reductions | CRYPTO, EUROCRYPT, TCC |
| Differential privacy mechanisms with learning focus | PETS, TPDP, ML venues |

## Cases

**A symbolic analysis of a deployed protocol.** Fits when the model, the properties and what the analysis cannot see are all explicit. A new abstraction or tool technique strengthens it; running an existing prover with a default model is thin.

**A hardware leak and a patch.** Needs a leakage model and a guarantee about the patch, otherwise a systems security venue.

**A user study of permission prompts.** Possible if it tests or builds a model of the security decision; otherwise SOUPS.

## Turning a systems finding into a CSF paper

Suppose, as an illustration, you found that a token delegation scheme lets a revoked service keep acting. The systems version reports the flaw and a patch. The foundational version asks what revocation should guarantee under delay, writes that as a property over traces, shows which delegation designs can satisfy it and which cannot, and then explains the observed flaw as one instance. The second is a CSF paper; if you have no appetite for the definition and the proof, send the first elsewhere.

## Output

```text
[CSF fit] foundational / borderline (ask chairs) / elsewhere
[Definition, result, adversary] <three phrases>
[Paper kind] research / SoK / challenge
[Alternative] <venue and reason>
```

## Reverify each cycle

- Scope wording, topic list, SoK and challenge calls.
