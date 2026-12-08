import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Packet, One Genius Upgrade — entry program.
//
// Writes exactly one sentence to /output/entry.txt: a single vivid
// upgrade that turns a packet of instant noodles into a restaurant-grade
// bowl. The upgrade is blooming: cook the packet's own seasoning in hot
// oil until its aroma explodes, before any water goes in, so the whole
// broth changes from the base up instead of from a topping.
const ENTRY =
  "Bloom the packet's seasoning in hot oil until it crackles, darkens, and smells like broth simmered for hours.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
