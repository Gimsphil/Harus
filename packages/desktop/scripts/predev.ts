import { $ } from "bun"

await $`bun ./scripts/copy-icons.ts ${process.env.HARUS_CHANNEL ?? "dev"}`

await $`cd ../harus && bun script/build-node.ts`
