import assert from "node:assert/strict";
import { formatDuration } from "../lib/formatDuration.js";
import { formatPace } from "../lib/formatPace.js";

assert.equal(formatDuration(305), "5:05");
assert.equal(formatDuration(65), "1:05");
assert.equal(formatPace(1525, 5000), "5:05 /km");
assert.equal(formatPace(3600, 10000), "6:00 /km");
console.log("ok");
