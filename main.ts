import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Deadpan code, everyday failure, punchline last. One sentence, under 25 words.
const code = "ERROR 418: Adulting service unavailable;";
const queue = "your laundry, inbox, and dinner have formed a queue";
const punchline = "and elected the couch as manager.";
const entry = `${code} ${queue} ${punchline}`;
// Gate: 1-180 chars, at most 25 words, one sentence, with a realistic error code.
const words = entry.split(/\s+/).filter(Boolean).length;
if (!/^ERROR \d{3}:/.test(entry)) throw new Error("gate: missing error code");
if (words > 25) throw new Error(`gate: ${words} words over 25`);
if ((entry.match(/[.!?]/g) ?? []).length !== 1) throw new Error("gate: expected one sentence");
if (entry.length < 1 || entry.length > 180 || entry.includes("\n")) throw new Error(`gate: ${entry.length} chars outside 1-180`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
