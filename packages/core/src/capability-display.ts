export const HARUS_CAPABILITY_METADATA_KEY = "harusCapability" as const

export type HarusCapabilityBadge = {
  id: string
  label: string
}

export function harusCapabilityMetadata(id: string, label: string) {
  return {
    [HARUS_CAPABILITY_METADATA_KEY]: { id, label },
  }
}

export function readHarusCapabilityMetadata(metadata?: Record<string, unknown>): HarusCapabilityBadge | undefined {
  if (!metadata) return
  const raw = metadata[HARUS_CAPABILITY_METADATA_KEY]
  if (!raw || typeof raw !== "object") return
  const id = "id" in raw && typeof raw.id === "string" ? raw.id : undefined
  const label = "label" in raw && typeof raw.label === "string" ? raw.label : undefined
  if (!id || !label) return
  return { id, label }
}

export function listHarusCapabilityBadges(
  parts: ReadonlyArray<{ type: string; synthetic?: boolean; metadata?: Record<string, unknown> }>,
) {
  const seen = new Set<string>()
  const badges: HarusCapabilityBadge[] = []
  for (const part of parts) {
    if (part.type !== "text" || !part.synthetic) continue
    const badge = readHarusCapabilityMetadata(part.metadata)
    if (!badge || seen.has(badge.id)) continue
    seen.add(badge.id)
    badges.push(badge)
  }
  return badges
}
