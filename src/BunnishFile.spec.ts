import { expect, test } from "bun:test";
import { rm } from "node:fs/promises";
import { bunnishFile } from "./BunnishFile";

test("basic write and read", async () => {
  await rm("./.temp/intermediate", { force: true, recursive: true });
  await bunnishFile("./.temp/intermediate/test.json").write(
    JSON.stringify({ hello: "world" }, null, "  "),
  );

  // Construct a separate instance to the same path.
  expect(
    (await bunnishFile("./.temp/intermediate/test.json").json()).hello,
  ).toEqual("world");
});
