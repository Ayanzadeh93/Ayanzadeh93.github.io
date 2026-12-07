---
name: fc-topic-selection
description: Use when judging whether a security, cryptography, blockchain or market-design result suits Financial Cryptography, and as which of its three paper categories. Compares neighbouring venues. Does not draft the paper.
---

# Financial Cryptography topic selection

Financial Cryptography and Data Security (FC) describes itself as a forum on information assurance with a specific focus on commercial contexts. The thirty-first edition runs 8 to 12 February 2027 in Barbados. It is organised by Stichting Financial Cryptography / IFCA, in cooperation with IACR.

Call: https://fc27.ifca.ai/cfp.html · Home: https://fc27.ifca.ai/

## The commerce test

The word in the title is wider than coins. The FC27 topic list runs from applied cryptography, zero-knowledge succinct arguments and post-quantum cryptography through consensus, MEV, stablecoins and cross-chain bridges to phishing, underground markets, usability, legal and regulatory issues, and the economics of security. The home page says submissions need not be exclusively concerned with cryptography, and that systems security and interdisciplinary work are particularly encouraged.

So ask two things. Who loses money, access or privacy if the property in this paper fails? Would a reader who builds or regulates transaction systems change a decision after reading it? If both answers are concrete, the paper is in scope even without a ledger in sight. If the only link to commerce is one sentence in the introduction, a general security or theory venue will read it better.

## Three categories

| You have | Category | FC27 limit | Title rule |
|---|---|---|---|
| A complete, novel result with its evidence | Regular | 15 pages, references and appendices excluded | none |
| Work in progress, a novel application, an industrial experience | Short | 8 pages, references excluded, no appendices | begins "Short Paper:" |
| An organised account of an area that adds insight, gaps or challenged assumptions | SoK | 20 pages, references and appendices excluded | begins "SoK:" |

Short papers are evaluated with a focus on novelty and the potential to spark interest and future research. The authors of some papers not accepted as regular may be offered acceptance as short papers, so a regular submission with a sharp core has a second way in.

## SoK is not a survey

The call states that an SoK must add value beyond a literature review. Test your outline: delete every paragraph that only reports what a paper did. What remains should still contain a taxonomy that predicts something, a measurement across systems, or an assumption you show to be false. If nothing remains, wait.

## Neighbours

| If the weight is on | Consider | Why |
|---|---|---|
| New primitive with proofs, no deployment story | CRYPTO, EUROCRYPT, ASIACRYPT, PKC, TCC | Proof reviewers are the audience |
| Blockchain systems and protocols at conference scale | AFT or a systems venue | Check their current scope |
| Attack on deployed software or networks, no commerce angle | USENIX Security, CCS, NDSS, RAID | Systems security committees |
| User behaviour as the whole contribution | SOUPS | Methods-literate reviewers |
| Mechanism or market theory | EC or WINE | Economics-and-computation committee |
| Early, narrow DeFi, voting, smart contract or analytics work | An FC affiliated workshop | Same week, same people |

FC27 listed seven affiliated workshops: CAAW (cryptoasset analytics), CoDecFin, DeFi, MCP (multiple concurrent proposers), PREDICT (prediction markets), Voting and WTSC (trusted smart contracts). Each has its own call and deadline.

## Failure cases

- A token or protocol design described in product language, with no threat model and no property stated precisely enough to be false.
- An empirical study of one chain over one week that presents counts without saying what they decide.
- A cryptographic construction whose "financial application" section could be swapped for any other application.

## Worked fit decisions

**A flaw in how a wallet derives nonces.** Strong fit, regular or short by size of evidence. The loss is direct and the audience acts on it.

**A game-theoretic analysis of a fee mechanism.** Fits if the model is tied to a mechanism people run or propose, and says which assumption carries the conclusion.

**A faster pairing implementation.** Possible only if you show what transaction system it unblocks, with measured effect on that system.

## Output

```text
[FC fit] strong / possible / better elsewhere
[Who is harmed or helped] <actor, loss or gain>
[Category] regular / short / SoK
[Closest alternative] <venue, one reason>
[Missing before submission] <evidence or none>
```

## Reverify each cycle

- Topic list, categories, limits, workshop list.
