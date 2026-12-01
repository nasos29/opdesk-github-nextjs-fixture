import assert from "node:assert/strict";
import { formatPercent } from "../lib/formatPercent.js";

assert.equal(formatPercent(0.256), "25.6%");
assert.equal(formatPercent(0.5), "50.0%");
assert.equal(formatPercent(0), "0.0%");
assert.equal(formatPercent(1), "100.0%");
console.log("ok");
