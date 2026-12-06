# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![Best AI Video Formula for Animation](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/museshiro/best-ai-video-formula-animation-20261207/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/museshiro/best-ai-video-formula-animation-20261207/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

[Best AI Video Formula for Animation on make.fun](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video that locks one character,
one sound and one look across every scene — applied scene by scene to
"Milo the Orange Cat and the Rain Lantern".

## How it works

`main.ts` (Node 22) writes the chosen formula (candidate A) to
`/output/entry.txt`. The formula itself is under 1000 characters, as the
bounty gate requires.

Two variants are included for comparison:

- `candidate-a.txt` — strict prompt template + ComfyUI/SDXL toolchain
  (the one submitted by `main.ts`).
- `candidate-b.txt` — lock-loop workflow + Kling/ElevenLabs/CapCut toolchain.

## The formula in brief

- **Character lock:** one character sheet (Milo: small orange tabby, big green
  eyes, blue knitted scarf), fixed seed 42, and the same reference image in
  every scene.
- **Sound lock:** one voice per character (Milo's warm meow), soft rain,
  gentle piano at 60bpm.
- **Quality lock:** 9:16, 24fps, Pixar-style 3D, warm soft light, smooth
  slow motion.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
