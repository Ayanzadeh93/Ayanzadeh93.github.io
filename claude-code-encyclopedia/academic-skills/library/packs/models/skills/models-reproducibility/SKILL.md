---
name: models-reproducibility
description: Use when making MODELS evaluation materials rerunnable: pinned modeling platforms, metamodels, model corpora, generators and AI settings. Does not apply for artifact badges.
---

# MODELS reproducibility

## What the call encourages

Foundations authors are strongly encouraged, and Practice authors encouraged, to make evaluation artifacts publicly available, through a GitHub repository or an alternative expected to provide long-term availability. For the blind Foundations Track, anything given to reviewers must not reveal the authors.

## The platform is the fragile part

Modeling toolchains depend on plug-in versions that move. A package that says "install the latest" stops working within months.

| Record | Example of what to write |
|---|---|
| IDE or platform | exact release name and build |
| Plug-ins and update sites | versions, with a local copy of the update site when licences allow |
| Language runtime | JDK or interpreter version |
| Solvers | name and version |
| Generated code | commit it, so readers can compare after regenerating |

A headless build is worth the afternoon it takes. A reviewer who must click through six wizards will stop at the third.

```bash
docker build -t modelsrep . && docker run --rm modelsrep ./run-all.sh | tee run.log
grep -ciE 'exception|error' run.log
```

Names are placeholders for your own image and script. Read the log; a zero count does not mean the numbers match the paper.

## Corpus manifest

```text
id    source             licence   elements  metamodel   used in
m01   public repository  EPL-2.0   412       lib.ecore   Table 2
m02   generator seed 7   own       10000     lib.ecore   Figure 6
m03   partner            closed    ~3000     partner     Table 4 (not shared)
```

Rows are illustrations. Closed models should still appear with approximate size and the reason they are absent. Offer a shareable surrogate with the same structure if you can.

## Model files carry identity

XMI and project files may hold user names, workspace paths and namespace URIs built from a university domain.

```bash
grep -rnE 'nsURI="https?://[^"]*|/Users/|/home/|C:\\Users' models/ metamodels/ | head
```

Replace namespace URIs consistently in metamodels and instances together, then reload every model to confirm nothing broke.

## Nondeterminism

Search-based and learning-based modeling approaches need seeds and repeated runs. Hosted language models also need stored raw outputs, since the service will change.

## Practice papers

Often little can be released. Release what teaches: a reduced metamodel with the same structure, example transformation rules, the interview guide, or the measurement definitions.

## Output

```text
[Public] <items, location>
[Pinned] platform, plug-ins, solvers: yes / no
[Headless run] works / manual steps <n>
[Withheld] <item: reason>
[Identity in files] clean / <hits>
```

## Reverify each cycle

- Artifact wording and anonymity rule for shared data.
