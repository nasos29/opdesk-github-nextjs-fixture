import assert from "node:assert/strict";
import { formatDistance } from "../lib/formatDistance.js";

assert.equal(formatDistance(850), "850 m");
assert.equal(formatDistance(1200), "1.2 km");
assert.equal(formatDistance(15000), "15 km");
console.log("ok");
