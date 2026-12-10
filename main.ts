// Letter to Your Future Self: One Crypto Lesson
// Writes a single short letter (1-500 chars) to /output/entry.txt.
// Stdlib only, no network calls, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Dear Future Me,

Remember the night you sold the ETH you'd held for two years, at 2 a.m., because a screenshot said the exchange was collapsing? You woke to green candles and an empty wallet, and the rumour was never even true.

So before you ever sell in a panic again, wait one sunrise. Check the source, not the shouting. The fear will still be there in the morning — but so will the facts.

Hold on. Being careful was never the mistake. Being rushed was.

— Me`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
