import type { Config } from "@/config/config"
import type { RuntimeFlags } from "@/effect/runtime-flags"

export function enabled(flags: RuntimeFlags.Info, cfg: Config.Info) {
  return flags.experimentalBackgroundSubagents || cfg.harusCapabilities?.backgroundSubagents === true
}

export function preferBackground(cfg: Config.Info) {
  if (cfg.harusCapabilities?.preferBackgroundSubagents === false) return false
  return (
    cfg.harusCapabilities?.preferBackgroundSubagents === true ||
    cfg.harusCapabilities?.backgroundSubagents === true
  )
}

export * as BackgroundSubagents from "./background-subagents"
