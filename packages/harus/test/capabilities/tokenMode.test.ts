import { describe, expect, test } from "bun:test"
import {
  getHarusTokenMode,
  nextHarusTokenMode,
  normalizeHarusTokenMode,
  resolveCapabilityLimits,
  shouldUseCompactDispatch,
} from "../../src/capabilities/tokenMode"
import { resolveHarusBootstrapAttachment, resetHarusBootstrap } from "../../src/capabilities/bootstrap"
import { resetSentAutoCapabilities, resolveAutoCapabilityAttachments } from "../../src/capabilities/autoCapabilities"

describe("tokenMode", () => {
  test("defaults to normal", () => {
    expect(getHarusTokenMode({})).toBe("normal")
    expect(normalizeHarusTokenMode(undefined)).toBe("normal")
  })

  test("cycles modes", () => {
    expect(nextHarusTokenMode("normal")).toBe("efficient")
    expect(nextHarusTokenMode("efficient")).toBe("caveman")
    expect(nextHarusTokenMode("caveman")).toBe("normal")
  })

  test("tightens capability limits by mode", () => {
    expect(resolveCapabilityLimits("normal")).toEqual({ maxPerTurn: 2, maxBootstrap: 6, skipBootstrap: false })
    expect(resolveCapabilityLimits("efficient")).toEqual({ maxPerTurn: 1, maxBootstrap: 2, skipBootstrap: false })
    expect(resolveCapabilityLimits("caveman")).toEqual({ maxPerTurn: 1, maxBootstrap: 1, skipBootstrap: true })
  })

  test("uses compact dispatch outside normal", () => {
    expect(shouldUseCompactDispatch("normal")).toBe(false)
    expect(shouldUseCompactDispatch("efficient")).toBe(true)
    expect(shouldUseCompactDispatch("caveman")).toBe(true)
  })

  test("skips verbose bootstrap in caveman mode", () => {
    resetHarusBootstrap("session-caveman")
    expect(
      resolveHarusBootstrapAttachment({
        sessionID: "session-caveman",
        agentMode: "primary",
        autoCapabilities: true,
        tokenMode: "caveman",
      }),
    ).toBeUndefined()
  })

  test("limits auto capability attachments in efficient mode", () => {
    resetSentAutoCapabilities("session-efficient")
    const attachments = resolveAutoCapabilityAttachments({
      userText: "review this PR, run tests, fix frontend UI, audit security, write docs",
      toolNames: ["task", "skill"],
      agentKey: "session-efficient",
      agentMode: "primary",
      autoCapabilities: true,
      tokenMode: "efficient",
    })
    expect(attachments.length).toBeLessThanOrEqual(2)
  })
})
