import { Config } from "effect"

function truthy(key: string) {
  const value = process.env[key]?.toLowerCase()
  return value === "true" || value === "1"
}

const HARUS_EXPERIMENTAL = truthy("HARUS_EXPERIMENTAL")
const copy = process.env["HARUS_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"]

export const Flag = {
  OTEL_EXPORTER_OTLP_ENDPOINT: process.env["OTEL_EXPORTER_OTLP_ENDPOINT"],
  OTEL_EXPORTER_OTLP_HEADERS: process.env["OTEL_EXPORTER_OTLP_HEADERS"],

  HARUS_AUTO_HEAP_SNAPSHOT: truthy("HARUS_AUTO_HEAP_SNAPSHOT"),
  HARUS_GIT_BASH_PATH: process.env["HARUS_GIT_BASH_PATH"],
  HARUS_CONFIG: process.env["HARUS_CONFIG"],
  HARUS_CONFIG_CONTENT: process.env["HARUS_CONFIG_CONTENT"],
  HARUS_DISABLE_AUTOUPDATE: truthy("HARUS_DISABLE_AUTOUPDATE"),
  HARUS_ALWAYS_NOTIFY_UPDATE: truthy("HARUS_ALWAYS_NOTIFY_UPDATE"),
  HARUS_DISABLE_PRUNE: truthy("HARUS_DISABLE_PRUNE"),
  HARUS_DISABLE_TERMINAL_TITLE: truthy("HARUS_DISABLE_TERMINAL_TITLE"),
  HARUS_SHOW_TTFD: truthy("HARUS_SHOW_TTFD"),
  HARUS_DISABLE_AUTOCOMPACT: truthy("HARUS_DISABLE_AUTOCOMPACT"),
  HARUS_DISABLE_MODELS_FETCH: truthy("HARUS_DISABLE_MODELS_FETCH"),
  HARUS_DISABLE_MOUSE: truthy("HARUS_DISABLE_MOUSE"),
  HARUS_FAKE_VCS: process.env["HARUS_FAKE_VCS"],
  HARUS_SERVER_PASSWORD: process.env["HARUS_SERVER_PASSWORD"],
  HARUS_SERVER_USERNAME: process.env["HARUS_SERVER_USERNAME"],

  // Experimental
  HARUS_EXPERIMENTAL_FILEWATCHER: Config.boolean("HARUS_EXPERIMENTAL_FILEWATCHER").pipe(
    Config.withDefault(false),
  ),
  HARUS_EXPERIMENTAL_DISABLE_FILEWATCHER: Config.boolean("HARUS_EXPERIMENTAL_DISABLE_FILEWATCHER").pipe(
    Config.withDefault(false),
  ),
  HARUS_EXPERIMENTAL_DISABLE_COPY_ON_SELECT:
    copy === undefined ? process.platform === "win32" : truthy("HARUS_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"),
  HARUS_MODELS_URL: process.env["HARUS_MODELS_URL"],
  HARUS_MODELS_PATH: process.env["HARUS_MODELS_PATH"],
  HARUS_DB: process.env["HARUS_DB"],

  HARUS_WORKSPACE_ID: process.env["HARUS_WORKSPACE_ID"],
  HARUS_EXPERIMENTAL_WORKSPACES: HARUS_EXPERIMENTAL || truthy("HARUS_EXPERIMENTAL_WORKSPACES"),

  // Evaluated at access time (not module load) because tests, the CLI, and
  // external tooling set these env vars at runtime.
  get HARUS_DISABLE_PROJECT_CONFIG() {
    return truthy("HARUS_DISABLE_PROJECT_CONFIG")
  },
  get HARUS_TUI_CONFIG() {
    return process.env["HARUS_TUI_CONFIG"]
  },
  get HARUS_CONFIG_DIR() {
    return process.env["HARUS_CONFIG_DIR"]
  },
  get HARUS_PURE() {
    return truthy("HARUS_PURE")
  },
  get HARUS_PERMISSION() {
    return process.env["HARUS_PERMISSION"]
  },
  get HARUS_PLUGIN_META_FILE() {
    return process.env["HARUS_PLUGIN_META_FILE"]
  },
  get HARUS_CLIENT() {
    return process.env["HARUS_CLIENT"] ?? "cli"
  },
}
