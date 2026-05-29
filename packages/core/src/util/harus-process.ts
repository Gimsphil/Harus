export const HARUS_RUN_ID = "HARUS_RUN_ID"
export const HARUS_PROCESS_ROLE = "HARUS_PROCESS_ROLE"
export const HARUS_START_DIRECTORY = "HARUS_START_DIRECTORY"

export function ensureRunID() {
  return (process.env[HARUS_RUN_ID] ??= crypto.randomUUID())
}

export function ensureProcessRole(fallback: "main" | "worker") {
  return (process.env[HARUS_PROCESS_ROLE] ??= fallback)
}

export function ensureProcessMetadata(fallback: "main" | "worker") {
  return {
    runID: ensureRunID(),
    processRole: ensureProcessRole(fallback),
  }
}

export function sanitizedProcessEnv(overrides?: Record<string, string>) {
  const env = Object.fromEntries(
    Object.entries(process.env).filter((entry): entry is [string, string] => entry[1] !== undefined),
  )
  return overrides ? Object.assign(env, overrides) : env
}
