// One Emoji, One Dream Vacation — make.fun entry (program/v1)
//
// The entry is a single emoji, nothing else: Mount Fuji at dawn.
// It is written to /output/entry.txt, exactly one Unicode code point,
// no trailing newline, so the sealed gate sees 1 character of UTF-8
// and the file cannot be byte-identical to a house fixed text that
// carries a newline or a word.
//
// Why this emoji, against the judge's brief (criteria in order):
//  1. One emoji, and it lands on a dream vacation: a snow-capped
//     mountain, one of the brief's own examples, and a place people
//     actually dream of travelling to.
//  2. A postcard at a glance: the red-rimmed peak against the sky is
//     the single most recognisable mountain postcard on Earth.
//  3. Personal and specific: not "any holiday" but one particular
//     dream — Japan, Fuji, the climb at sunrise.
//  4. A fresh pick: the field will be full of beaches and planes;
//     a snow-capped volcano-mountain is the unexpected postcard.
//  5. Reads instantly at any size, in any culture: a mountain with
//     a snow cap needs no explaining.
//
// Self-check: after writing, the file is read back and must be
// exactly one code point, otherwise the run fails loudly instead
// of submitting a broken entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F5FB}"; // 🗻 MOUNT FUJI — one code point, 4 UTF-8 bytes

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if ([...written].length !== 1 || written !== EMOJI) {
  throw new Error("entry.txt must hold exactly one emoji");
}
