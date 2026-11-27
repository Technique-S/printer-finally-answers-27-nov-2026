import { readFileSync, writeFileSync } from "node:fs";
import { LINE } from "./printer.ts";

// Gate: UTF-8 text of 1 to 240 characters, not only whitespace, one line.
// Count code points, so a symbol or accented letter is one character.
const MIN = 1;
const MAX = 240;
const text = LINE;
const length = [...text].length;
if (length < MIN || length > MAX) {
  throw new Error(`comeback is ${length} characters, outside ${MIN}..${MAX}`);
}
if (!text.trim()) throw new Error("comeback is blank");
// The printer gets exactly one line: no control characters or separators.
if (/[\x00-\x1f\x7f\u2028\u2029]/.test(text)) {
  throw new Error("comeback contains a control character");
}
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const path = `${dir}/entry.txt`;
writeFileSync(path, text, "utf8");
if (readFileSync(path, "utf8") !== text) {
  throw new Error("entry.txt did not read back as written");
}
