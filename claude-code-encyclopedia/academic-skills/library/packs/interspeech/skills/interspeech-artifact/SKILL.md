---
name: interspeech-artifact
description: Use when planning code, model, data or demo release around an Interspeech paper, including anonymity during review and licence choices afterwards. Does not submit to an artifact evaluation, as none was found.
---

# Interspeech artifact

## No artifact track found

The Interspeech 2027 pages read on 2026-12-07 do not describe an artifact evaluation, badges or a required code release. The success guidelines ask for a statement that code is or will be public, or enough detail to reproduce, and the ISCA code of ethics encourages making code and data freely available.

So release is voluntary, and its value is trust and reuse. Show and Tell is the separate route for a live system.

## Decide per object

| Object | During review | After acceptance |
|---|---|---|
| Training and inference code | Anonymous archive, or promise | Public repository with a tag |
| Model weights | Usually promise | Model hub with a card |
| Split lists and scoring | Include if possible | Public, they are cheap |
| New corpus | Describe fully | Release with licence and consent terms |
| Demo audio | Supplement | Project page |

## Speech-specific release hazards

- **Consent scope.** Consent to be recorded for research is not consent to redistribute. Check the wording before publishing a single clip.
- **Voice cloning weights.** A model that imitates speakers deserves a stated use restriction, and possibly gated access.
- **Licences upstream.** Weights trained on a non-commercial corpus inherit constraints; read each corpus licence.
- **Health data.** Voice can identify a patient. Features may too. Ask the data owner.

## Anonymous code during review

Copy the working tree without history, then remove author headers, cluster names and internal paths.

```bash
git archive --format=tar HEAD | (mkdir -p /tmp/anon && tar -x -C /tmp/anon)
grep -rnIiE 'copyright|author|@|/home/|/mnt/' /tmp/anon | head -40
```


## The paper licence is separate

Under the ISCA Archiving Policy for papers submitted from 24 November 2026, authors keep copyright and keep all rights to code, data and other intellectual property described in the paper; the exclusive licence to ISCA covers the paper's text, figures and tables. Your code licence is therefore your choice, subject to your employer and your data terms.

Source: https://isca-speech.org/ISCA-Archive-licence

## Output

```text
[Release] code <now/later/no>, weights <...>, data <...>
[Licences] code <x>, data <x>, upstream checked yes/no
[Consent] redistribution allowed yes/no
[Promise in paper] matches plan yes/no
```

## Reverify each cycle

- Whether an artifact or code policy has appeared, archiving policy version.
