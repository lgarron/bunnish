.PHONY: build
build: build-js build-types

.PHONY: setup
setup:
	bun install --frozen-lockfile

.PHONY: build-js
build-js: setup
	bun run ./script/build-js.ts

.PHONY: build-types
build-types: setup
	bun x typescript --project ./tsconfig.build-types.json

.PHONY: lint
lint: setup
	bun x @biomejs/biome check

.PHONY: format
format: setup
	bun x @biomejs/biome check --write

.PHONY: prepublishOnly
prepublishOnly: test clean build

.PHONY: test
test: setup test-bun test-build-node test-build-bun

.PHONY: test-bun
test-bun:
	bun test

.PHONY: test-build-node
test-build-node: build-js
	node -- 'test/node.js'

.PHONY: test-build-bun
test-build-bun: build-js
	bun run -- 'test/node.js'

.PHONY: clean
clean:
	rm -rf ./dist

.PHONY: reset
reset: clean
	rm -rf ./node_modules

.PHONY: publish
publish:
	npm publish
