import assert from "node:assert/strict";
import { formatTemp } from "../lib/formatTemp.js";

assert.equal(formatTemp(20), "68°F");
assert.equal(formatTemp(0), "32°F");
assert.equal(formatTemp(100), "212°F");
console.log("ok");
