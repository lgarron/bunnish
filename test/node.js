import assert from "node:assert";
import { bunnishFile } from "../dist/lib/bunnish/index.js";

await bunnishFile("./.temp/intermediate/test.json").write(
  JSON.stringify({ hello: "world" }, null, "  "),
);

const { hello } = await bunnishFile("./.temp/intermediate/test.json").json();
assert.equal(hello, "world");

console.log("✅ OK");
