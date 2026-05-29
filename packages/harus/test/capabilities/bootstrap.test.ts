import { describe, expect, test } from "bun:test"
import { HARUS_CAPABILITY_IDS } from "../../src/capabilities/ids"
import { resetHarusBootstrap, resolveHarusBootstrapAttachment } from "../../src/capabilities/bootstrap"

describe("resolveHarusBootstrapAttachment", () => {
  test("injects bootstrap once for primary agents", () => {
    resetHarusBootstrap()
    const first = resolveHarusBootstrapAttachment({
      sessionID: "ses_test",
      agentMode: "primary",
      autoCapabilities: true,
      disabled: [],
    })
    expect(first?.skillName).toBe("Harus Auto")
    expect(first?.content).toContain("harus-subagents")

    const second = resolveHarusBootstrapAttachment({
      sessionID: "ses_test",
      agentMode: "primary",
      autoCapabilities: true,
      disabled: [],
    })
    expect(second).toBeUndefined()
  })

  test("respects disabled packs in bootstrap content", () => {
    resetHarusBootstrap()
    const attachment = resolveHarusBootstrapAttachment({
      sessionID: "ses_disabled",
      agentMode: "primary",
      autoCapabilities: true,
      disabled: [HARUS_CAPABILITY_IDS.marketing],
    })
    expect(attachment?.content).not.toContain("Harus Marketing")
  })
})
