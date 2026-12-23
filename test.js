const assert = require("node:assert");
const { parseCount, calculateAttendance: calc } = require("./math.js");

assert.deepStrictEqual(calc(30, 40), { percentage: 75, canBunk: 0, mustAttend: 0 });
assert.strictEqual(calc(20, 40).mustAttend, 40);
assert.strictEqual(calc(40, 40).canBunk, 13);
assert.strictEqual(calc(29, 40).mustAttend, 4);
assert.strictEqual(calc(33, 40).canBunk, 4);
assert.strictEqual(calc(0, 1).mustAttend, 3);
assert.ok(calc(41, 40).error);
assert.ok(calc(0, 0).error);
for (const bad of ["", "  ", "-1", "2.5", "abc", "1e3"]) assert.ok(parseCount(bad, "Total").error, bad);
console.log("All tests passed");
