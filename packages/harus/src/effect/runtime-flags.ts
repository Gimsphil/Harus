import { Config, ConfigProvider, Context, Effect, Layer } from "effect"
import { ConfigService } from "@/effect/config-service"

const bool = (name: string) => Config.boolean(name).pipe(Config.withDefault(false))
const positiveInteger = (name: string) =>
  Config.number(name).pipe(
    Config.map((value) => (Number.isInteger(value) && value > 0 ? value : undefined)),
    Config.orElse(() => Config.succeed(undefined)),
  )
const experimental = bool("HARUS_EXPERIMENTAL")
const enabledByExperimental = (name: string) =>
  Config.all({ experimental, enabled: bool(name) }).pipe(Config.map((flags) => flags.experimental || flags.enabled))

export class Service extends ConfigService.Service<Service>()("@harus/RuntimeFlags", {
  autoShare: bool("HARUS_AUTO_SHARE"),
  pure: bool("HARUS_PURE"),
  disableDefaultPlugins: bool("HARUS_DISABLE_DEFAULT_PLUGINS"),
  disableChannelDb: bool("HARUS_DISABLE_CHANNEL_DB"),
  disableEmbeddedWebUi: bool("HARUS_DISABLE_EMBEDDED_WEB_UI"),
  disableExternalSkills: bool("HARUS_DISABLE_EXTERNAL_SKILLS"),
  disableLspDownload: bool("HARUS_DISABLE_LSP_DOWNLOAD"),
  skipMigrations: bool("HARUS_SKIP_MIGRATIONS"),
  disableClaudeCodePrompt: Config.all({
    broad: bool("HARUS_DISABLE_CLAUDE_CODE"),
    direct: bool("HARUS_DISABLE_CLAUDE_CODE_PROMPT"),
  }).pipe(Config.map((flags) => flags.broad || flags.direct)),
  disableClaudeCodeSkills: Config.all({
    broad: bool("HARUS_DISABLE_CLAUDE_CODE"),
    direct: bool("HARUS_DISABLE_CLAUDE_CODE_SKILLS"),
  }).pipe(Config.map((flags) => flags.broad || flags.direct)),
  enableExa: Config.all({
    experimental,
    enabled: bool("HARUS_ENABLE_EXA"),
    legacy: bool("HARUS_EXPERIMENTAL_EXA"),
  }).pipe(Config.map((flags) => flags.experimental || flags.enabled || flags.legacy)),
  enableParallel: Config.all({
    enabled: bool("HARUS_ENABLE_PARALLEL"),
    legacy: bool("HARUS_EXPERIMENTAL_PARALLEL"),
  }).pipe(Config.map((flags) => flags.enabled || flags.legacy)),
  enableExperimentalModels: bool("HARUS_ENABLE_EXPERIMENTAL_MODELS"),
  enableQuestionTool: bool("HARUS_ENABLE_QUESTION_TOOL"),
  experimentalScout: enabledByExperimental("HARUS_EXPERIMENTAL_SCOUT"),
  experimentalBackgroundSubagents: enabledByExperimental("HARUS_EXPERIMENTAL_BACKGROUND_SUBAGENTS"),
  experimentalLspTy: bool("HARUS_EXPERIMENTAL_LSP_TY"),
  experimentalLspTool: enabledByExperimental("HARUS_EXPERIMENTAL_LSP_TOOL"),
  experimentalOxfmt: enabledByExperimental("HARUS_EXPERIMENTAL_OXFMT"),
  experimentalPlanMode: enabledByExperimental("HARUS_EXPERIMENTAL_PLAN_MODE"),
  experimentalEventSystem: enabledByExperimental("HARUS_EXPERIMENTAL_EVENT_SYSTEM"),
  experimentalWorkspaces: enabledByExperimental("HARUS_EXPERIMENTAL_WORKSPACES"),
  experimentalIconDiscovery: enabledByExperimental("HARUS_EXPERIMENTAL_ICON_DISCOVERY"),
  outputTokenMax: positiveInteger("HARUS_EXPERIMENTAL_OUTPUT_TOKEN_MAX"),
  bashDefaultTimeoutMs: positiveInteger("HARUS_EXPERIMENTAL_BASH_DEFAULT_TIMEOUT_MS"),
  experimentalNativeLlm: bool("HARUS_EXPERIMENTAL_NATIVE_LLM"),
  client: Config.string("HARUS_CLIENT").pipe(Config.withDefault("cli")),
}) {}

export type Info = Context.Service.Shape<typeof Service>

const emptyConfigLayer = Service.defaultLayer.pipe(
  Layer.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({}))),
  Layer.orDie,
)

export const layer = (overrides: Partial<Info> = {}) =>
  Layer.effect(
    Service,
    Effect.gen(function* () {
      const flags = yield* Service
      return Service.of({ ...flags, ...overrides })
    }),
  ).pipe(Layer.provide(emptyConfigLayer))

export const defaultLayer = Service.defaultLayer.pipe(Layer.orDie)

export * as RuntimeFlags from "./runtime-flags"
