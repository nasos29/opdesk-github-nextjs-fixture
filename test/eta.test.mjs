import assert from "node:assert/strict";
import { formatEta } from "../lib/formatEta.js";

assert.equal(formatEta(90), "1:30");
assert.equal(formatEta(5), "0:05");
assert.equal(formatEta(0), "0:00");
assert.equal(formatEta(125), "2:05");
console.log("ok");
