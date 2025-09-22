# `bunnish`

A subset of the `bun` API without a dependency on the `bun` runtime (i.e. usable in `node`).

## Example

```js
import { bunnishFile } from "bunnish";

await bunnishFile("./.temp/intermediate/test.json").write(
  JSON.stringify({ hello: "world" }, null, "  "),
);

const { hello } = (await bunnishFile("./.temp/intermediate/test.json").json());
console.log(hello);
```
