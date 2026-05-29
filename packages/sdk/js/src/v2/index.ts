export * from "./client.js"
export * from "./server.js"

import { createHarusClient } from "./client.js"
import { createHarusServer } from "./server.js"
import type { ServerOptions } from "./server.js"

export * as data from "./data.js"

export async function createHarus(options?: ServerOptions) {
  const server = await createHarusServer({
    ...options,
  })

  const client = createHarusClient({
    baseUrl: server.url,
  })

  return {
    client,
    server,
  }
}
