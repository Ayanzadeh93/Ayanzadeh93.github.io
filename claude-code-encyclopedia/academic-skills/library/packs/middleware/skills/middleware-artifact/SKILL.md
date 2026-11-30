---
name: middleware-artifact
description: Use when preparing anonymous links for Middleware review or the Artifact Availability evaluation after acceptance. Makes a distributed system runnable by one person. Does not change the claims.
---

# Middleware artifact

Use this twice.

Call: https://middleware-conf.github.io/2027/call-for-papers/

## In review

Adding a link to research artifacts is encouraged and not mandatory. Use an anonymization tool, and leave nothing that identifies you. Non-anonymized links are grounds for immediate rejection.

```bash
A=$(mktemp -d) && git archive HEAD | tar -x -C "$A" && cd "$A" && pwd
grep -RInE 'registry\.|ghcr\.io/|docker\.io/|gcr\.io/|amazonaws\.com|azurecr\.io|\.svc\.cluster|arn:aws|projects/[a-z0-9-]+' . | head -20
grep -RInEi 'maintainer|copyright|author|@[a-z0-9.-]+\.[a-z]{2,}' . | head -20
grep -RInE 'go\.mod|module github|import ".*github\.com/' . | head
```

Distributed systems leak identity through image registries, module paths, cloud account numbers, cluster names, Helm chart owners, and the public name of the system. Replace module paths consistently, and build once from the anonymous copy to see that it works.

## After acceptance

The call: authors of accepted papers are invited to submit publicly available supporting materials as source materials in the ACM Digital Library. A separate committee vets them in the **Artifact Availability Evaluation**. Voluntary, no influence on acceptance. Successful papers that are available in the library get a badge printed on the paper. Functionality or reproduction badges are not described. Dates were not given.

## One laptop, one hour

An evaluator or a student has no cluster. Provide:

1. `up`: all components on one machine in containers, with limits that let it run in 8 GB.
2. `demo`: the page-1 program, with and without the layer.
3. `break`: one failure from the paper, showing what the program sees.
4. `bench-small`: the shape of one figure.
5. `cluster/`: infrastructure code for the full setup with cost per hour printed **before** it creates anything, and `down` that removes all of it.

`down` is an ethical matter: forgotten clusters cost strangers money. Tag all resources, and list what remains after removal.

## Contract tests

Ship the contract box as executable tests. They outlive the benchmark and help those who build on you. Include tests for what is **not** promised, marked as such.

## Licences and data

Component licences, including those that restrict offering as a service. Traces with terms. Model weights are linked, not copied. Recorded tool replies in place of live services.

## Output

```text
[Middleware artifact] review link: none / anonymous at <x>, built from anonymous copy
[Leaks checked] registries, modules, accounts, names
[Availability evaluation] planned: yes/no, date <when announced>
[Laptop path] up, demo, break, bench-small: minutes <n>
[Cluster path] cost shown before, down verified
[Contract tests] <n>, not-promised <n>
[Licences] <ok>
```

## Reverify each cycle

- Dates and kinds of badges.
