import { Effect } from "effect"
import { Config } from "@/config/config"
import { ALL_HARUS_CAPABILITY_IDS, type HarusCapabilityId } from "./ids"

let testDisabledOverride: HarusCapabilityId[] | null | undefined

const LEGACY_CAPABILITY_IDS: Record<string, HarusCapabilityId> = {
  "harus-agents": "harus-subagents",
}

export function setTestDisabledHarusCapabilities(disabled: HarusCapabilityId[] | null): void {
  testDisabledOverride = disabled
}

function normalizeCapabilityId(id: string): HarusCapabilityId | undefined {
  const mapped = LEGACY_CAPABILITY_IDS[id] ?? id
  if ((ALL_HARUS_CAPABILITY_IDS as string[]).includes(mapped)) return mapped as HarusCapabilityId
}

export const getDisabledHarusCapabilityIds = Effect.fn("HarusCapabilities.getDisabled")(function* () {
  if (testDisabledOverride !== undefined) return testDisabledOverride ?? []
  const config = yield* Config.Service
  const cfg = yield* config.get()
  const raw = cfg.harusCapabilities?.disabled ?? []
  return raw.flatMap((id) => {
    const normalized = normalizeCapabilityId(id)
    return normalized ? [normalized] : []
  })
})

export const isHarusCapabilityEnabled = Effect.fn("HarusCapabilities.isEnabled")(function* (
  id: HarusCapabilityId,
) {
  const disabled = yield* getDisabledHarusCapabilityIds()
  return !disabled.includes(id)
})

export const getEnabledHarusCapabilityIds = Effect.fn("HarusCapabilities.getEnabled")(function* () {
  const disabled = yield* getDisabledHarusCapabilityIds()
  return ALL_HARUS_CAPABILITY_IDS.filter((id) => !disabled.includes(id))
})