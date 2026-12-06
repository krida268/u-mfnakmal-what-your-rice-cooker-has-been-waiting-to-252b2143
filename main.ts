import { mkdirSync as warmThePot, writeFileSync as serveTheRice } from "node:fs";

const longHeldIn =
  "You unplug me to charge your phone. I cooked your wedding rice. I think about that a lot.";
const counterSpot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
warmThePot(counterSpot, { recursive: true });
serveTheRice(`${counterSpot}/entry.txt`, `${longHeldIn}\n`, "utf8");
