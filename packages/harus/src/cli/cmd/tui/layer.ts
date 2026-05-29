import { Layer } from "effect"
import { TuiConfig } from "./config/tui"
import { Npm } from "@harus-ai/core/npm"
import { Observability } from "@harus-ai/core/effect/observability"

export const CliLayer = Observability.layer.pipe(Layer.merge(TuiConfig.layer), Layer.provide(Npm.defaultLayer))
