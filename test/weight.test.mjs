import assert from "node:assert/strict";
import { formatWeight } from "../lib/formatWeight.js";

assert.equal(formatWeight(1500), "1.50 kg");
assert.equal(formatWeight(500), "0.50 kg");
assert.equal(formatWeight(0), "0.00 kg");
console.log("ok");
