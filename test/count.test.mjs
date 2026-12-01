import assert from "node:assert/strict";
import { formatCount } from "../lib/formatCount.js";

assert.equal(formatCount(999), "999");
assert.equal(formatCount(1500), "1.5k");
assert.equal(formatCount(12000), "12.0k");
assert.equal(formatCount(0), "0");
console.log("ok");
