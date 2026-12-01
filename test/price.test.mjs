import assert from "node:assert/strict";
import { formatPrice } from "../lib/formatPrice.js";

assert.equal(formatPrice(1990), "19.90");
assert.equal(formatPrice(0), "0.00");
assert.equal(formatPrice(125), "1.25");
console.log("ok");
