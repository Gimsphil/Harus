declare global {
  const HARUS_VERSION: string
  const HARUS_CHANNEL: string
}

export const InstallationVersion = typeof HARUS_VERSION === "string" ? HARUS_VERSION : "local"
export const InstallationChannel = typeof HARUS_CHANNEL === "string" ? HARUS_CHANNEL : "local"
export const InstallationLocal = InstallationChannel === "local"
