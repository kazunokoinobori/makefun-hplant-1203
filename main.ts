// The Houseplant's Complaint, One Line — a text from the plant, deadpan.
// A week with no water, and the soil gave out before the plant did.
// The complaint is a status report: dry soil, then silence.
// Two fragments: the neglect, then the casualty. The plant never begs.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const message = "A week with no water. The soil cracked first.";
const dir = "/output";
const file = dir + "/entry.txt";

mkdirSync(dir, { recursive: true });
writeFileSync(file, message, "utf8");
chmodSync(file, 0o644);
console.log(`wrote ${message.length} chars to ${file}`);
