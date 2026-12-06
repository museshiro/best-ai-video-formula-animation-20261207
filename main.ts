// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes the chosen formula (candidate A) to /output/entry.txt.
import { writeFileSync } from "node:fs";

const FORMULA = `FORMULA: LOCK-3 AI ANIMATION (9:16, 24fps, Pixar-style 3D, warm soft light).
CHARACTER SHEET (paste verbatim every scene): Milo, small orange tabby, big green eyes, blue knitted scarf. Seed 42, ref image milo.png (IPAdapter 0.7) in every prompt.
TEMPLATE: "[CHAR] + [ACTION] + [PLACE], Pixar-style 3D, 9:16, 24fps, warm soft light, seed 42, smooth slow motion, no text, no extra limbs."
WORKFLOW: 1) sheet+ref 2) storyboard 3 scenes 3) keyframes SDXL/ComfyUI 4) img2video 5) check face/scarf/seed 6) fix worst frame, regen 7) assemble+sound.
SOUND: Milo=one warm voice (ElevenLabs clone, meow pitch +2); rain loop -18dB, piano 60bpm C major, duck music under meow.
SCENES: 1) Milo walks alone in drizzle, lantern unlit, slow pan. 2) Lantern glows warm gold, rain turns to sparkles, slow push-in. 3) Milo shares light with friends under one big umbrella, wide shot.
CARRY: same sheet+seed+ref+voice+style every scene; reject any frame where eyes/scarf change.`;

try {
  // Gate: entry must be 1-1000 characters of UTF-8 text.
  if ([...FORMULA].length === 0 || [...FORMULA].length > 1000) {
    console.error(`Formula is ${[...FORMULA].length} chars; must be 1-1000.`);
    process.exit(1);
  }
  writeFileSync("/output/entry.txt", FORMULA, "utf8");
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
  process.exit(1);
}
