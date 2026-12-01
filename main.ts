import { mkdirSync, writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

const LINE =
  "Food: 3/10, cold chicken at 3 a.m. Bed: warm — I claimed it. Staff's note: 'Please stop sitting on my laptop during my 9 a.m. call.'";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
chmodSync(OUTPUT_PATH, 0o644);

const back = readFileSync(OUTPUT_PATH, "utf8");
const mode = statSync(OUTPUT_PATH).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`bad mode: ${mode.toString(8)}`);
}
if (back !== LINE) {
  throw new Error("content mismatch after write");
}

const bytes = Buffer.byteLength(LINE, "utf8");
if (Buffer.byteLength(back, "utf8") !== bytes) {
  throw new Error("byte length mismatch after write");
}
if (LINE.length > 160) {
  throw new Error(`line too long: ${LINE.length} chars`);
}
console.log(`wrote ${OUTPUT_PATH} (${LINE.length} chars, ${bytes} bytes, mode 0644)`);
