import assert from "node:assert/strict";
import { formatSku } from "../lib/formatSku.js";

assert.equal(formatSku(1990), "HT-01990");
assert.equal(formatSku(7), "HT-00007");
assert.equal(formatSku(0), "HT-00000");
console.log("ok");
