const assert = require("assert");
const { checkMessage } = require("./bot");

assert.strictEqual(checkMessage("Hello", false), "Message allowed");

assert.strictEqual(
  checkMessage("https://example.com", false),
  "Link detected - deletion required"
);

assert.strictEqual(
  checkMessage("https://example.com", true),
  "Admin message allowed"
);

console.log("All tests passed!");
