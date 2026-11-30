---
name: ecoop-artifact
description: Use when preparing an accepted ECOOP paper's artifact for Functional, Reusable, and Available, with Docker or VM image, DARTS description, and a ten-minute run. Does not alter the paper.
---

# ECOOP artifact

Use this after acceptance, with the material from the supplement.

Artifact call: https://2027.ecoop.org/track/ecoop-2027-artifact-evaluation · Papers: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## Know which sentences apply

The page has sentences inherited from years when artifacts went with the submission and influenced the paper review. It also says that this year evaluation is **exceptionally single-blind and done only for accepted papers**. Plan by the second. What influences the paper review is the supplement.

| | Round 1 | Round 2 |
|---|---|---|
| Submit | 5 February 2027 | 15 April 2027 |
| Kick-the-tires response | 24 February 2027 | 29 April 2027 |
| Notification | 9 March 2027 | 10 May 2027 |

Eight days after notification in Round 1, seven in Round 2. Site: `ecoop27aec.hotcrp.com`, which was announced and not open when read.

## Badges

**Functional**: documented, consistent, complete, exercisable, with evidence of verification and validation. All experimental claims of the paper should be reproducible through it. **Reusable**: significantly beyond, judged by the **reuse scenarios you describe**. **Available**: independent of the outcome, only for artifacts published on DARTS, with a DOI. A few get a Distinguished Artifact award.

So for Reusable you write the exam. Give three scenarios: use the tool on a new program, extend it with a new rule, reuse a component elsewhere. Each with inputs, commands, expected output, and variations an evaluator may try.

## Form

- A **built** Docker image, not only a Dockerfile, or an OVF/OVA virtual machine with everything installed.
- One self-contained archive in a common format, with instructions to start.
- No downloads during experiments or tests.
- Short run of at most ten minutes, offered first.
- Push-button: one script computes and draws figures. Progress messages or expected duration.
- Open formats: CSV, JSON.
- Table from outputs to the paper's tables, figures, and subsections.
- Resource constraints: hardware, OS.
- No multi-day runs. Provide the full set and a reduced one.
- Special hardware: contact the chairs, offer remote access, preferably SSH.
- Host without tracking of IP addresses or permissions per download. Zenodo is recommended.
- Description as PDF following the DARTS template and their submission template (the 2025 one is stated to be the same this year).

## Test offline

```bash
IMG=ecoop-artifact; T=artifact.tgz
test -f "$T" || { echo "STOP: $T not found"; exit 1; }
command -v docker >/dev/null || { echo "STOP: docker is missing"; exit 1; }
docker image inspect "$IMG" --format '{{.Architecture}} {{.Size}}'
docker run --rm --network none --memory 8g --cpus 4 "$IMG" ./quick.sh; echo "quick exit $?"
docker run --rm --network none "$IMG" sh -c 'ls; test -f README.md && echo readme'
ls -lh "$T"; sha256sum "$T" 2>/dev/null || shasum -a 256 "$T"
```

`--network none` finds the hidden download. Check the architecture: an image built on an ARM laptop does not run well for most evaluators. Provide both or state it.

## Conversation

Two phases. Kick-the-tires: integrity and setup. Then a 48-hour discussion, in which you are expected to settle the issues in **a single response**, at first. Someone who can rebuild the image must be free in those two days. Then assessment against the claims of your documentation, so do not claim there what the paper does not.

## Proof artifacts

Compiled development, list of theorem names mapped to the paper, command that prints axioms, build time, and what was not mechanized. An evaluator cannot check a proof in an afternoon, but can check that the statement in the file matches the paper. Help by placing both side by side.

## Output

```text
[ECOOP artifact] round <n>, due <date> · badges sought <x>
[Image] built, arch <x>, runs without network, quick <minutes>
[Claims -> scripts] <n of n>, outputs mapped to figures
[Reuse scenarios] <three, with variations>
[DARTS description] template filled, PDF
[48 hours] <who, dates>
[Host] no tracking, <x>
```

## Reverify each cycle

- Whether evaluation is after acceptance, dates, template year.
