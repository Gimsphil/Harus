import { describe, expect, test } from "bun:test"
import { Effect, Layer } from "effect"
import { HARUS_CAPABILITY_IDS } from "../../src/capabilities/ids"
import {
  getAutoCapabilityAttachments,
  getSentAutoCapabilities,
  resetSentAutoCapabilities,
  resolveAutoCapabilityAttachments,
} from "../../src/capabilities/autoCapabilities"
import { setTestDisabledHarusCapabilities } from "../../src/capabilities/settings"
import { Config } from "../../src/config/config"
import { testEffect } from "../lib/effect"

const it = testEffect(Layer.mergeAll(Config.defaultLayer))

describe("getAutoCapabilityAttachments", () => {
  it.effect("surfaces Harus Browser for URL in user text", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "open https://example.com and click login",
        toolNames: ["webfetch"],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Browser")).toBe(true)
    }))

  it.effect("surfaces Harus Research for training keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "help me fine-tune with LoRA and evaluate on a benchmark",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Research")).toBe(true)
    }))

  it.effect("surfaces Harus Marketing for GTM keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "run a cold email outbound experiment for our ICP",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Marketing")).toBe(true)
    }))

  it.effect("surfaces Harus Skills Vault for antigravity mention", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "install npx antigravity-awesome-skills and use @brainstorming",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Skills Vault")).toBe(true)
    }))

  it.effect("surfaces Harus Taste for taste-skill keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "redesign the landing with taste-skill — no AI slop",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Taste")).toBe(true)
    }))

  it.effect("surfaces Harus Graphify for graphify keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "run /graphify on this massive codebase to reduce tokens",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Graphify")).toBe(true)
    }))

  it.effect("surfaces Harus Productivity for voltagent keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "browse awesome-agent-skills on officialskills.sh for stripe skill",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Productivity")).toBe(true)
    }))

  it.effect("surfaces Cursor catalog for skills.sh keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "install from skills.sh using npx skills add",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Cursor Skills Directory")).toBe(true)
    }))

  it.effect("surfaces Anthropic catalog for anthropics/skills keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "use anthropics/skills official anthropic skill for pptx",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Anthropic Official Skills")).toBe(true)
    }))

  it.effect("surfaces Harus Growth for marketingskills keywords", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "install from marketingskills.com using coreyhaines customer research skill",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Growth")).toBe(true)
    }))

  it.effect("surfaces Harus DTC Marketing for klaviyo keywords", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "audit klaviyo flows with claude-marketing dtc pack",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus DTC Marketing")).toBe(true)
    }))

  it.effect("surfaces Harus Business for alirezarezvani keywords", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "use alirezarezvani claude-skills litreview for grant proposal",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Business")).toBe(true)
    }))

  it.effect("surfaces Harus Research for orchestra keywords", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "run autoresearch with orchestra-research ai-research-skills",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Research")).toBe(true)
    }))

  it.effect("surfaces Harus Self-Improvement for learn keywords", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "run /learn and extract learnings to AGENTS.md",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Self-Improvement")).toBe(true)
    }))

  it.effect("surfaces Harus Obsidian for vault keywords", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "search my obsidian vault for architecture meeting notes",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Obsidian")).toBe(true)
    }))

  it.effect("respects disabled setting", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([HARUS_CAPABILITY_IDS.marketing])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "SEO landing page CRO audit",
        toolNames: [],
      })
      expect(attachments).toHaveLength(0)
    }))

  it.effect("auto-surfaces Harus Subagents for primary agents without keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "fix the login bug in auth.ts",
        toolNames: ["task", "read", "grep"],
        agentMode: "primary",
        autoSubagents: true,
        autoCapabilities: true,
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Subagents")).toBe(true)
    }))

  it.effect("bootstrap turn surfaces multiple capability packs", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "implement auth and write tests",
        toolNames: ["task", "skill", "read"],
        agentMode: "primary",
        autoCapabilities: true,
      })
      expect(attachments.length).toBeGreaterThan(2)
    }))

  it.effect("does not auto-surface Harus Subagents when autoSubagents is disabled", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "fix the login bug in auth.ts",
        toolNames: ["task", "read", "grep"],
        agentMode: "primary",
        autoSubagents: false,
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Subagents")).toBe(false)
    }))

  it.effect("surfaces Harus Subagents for orchestration keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "orchestrate subagents for this feature",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Subagents")).toBe(true)
    }))

  it.effect("surfaces Harus Superpowers for TDD keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "use test-driven development and superpowers before building this feature",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Superpowers")).toBe(true)
    }))

  it.effect("surfaces Harus Security for audit keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "run a security audit with OWASP checklist and threat model",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Security")).toBe(true)
    }))

  it.effect("surfaces Harus DevTools for deploy keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "deploy to vercel and set up stripe webhook billing",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus DevTools")).toBe(true)
    }))

  it.effect("surfaces Harus Testing for playwright keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "write playwright e2e tests for the login flow",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Testing")).toBe(true)
    }))

  it.effect("surfaces Harus Code Review for PR keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "code review this PR before merge",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Code Review")).toBe(true)
    }))

  it.effect("surfaces Harus AWS for lambda keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "deploy a lambda function with dynamodb",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus AWS")).toBe(true)
    }))

  it.effect("surfaces Harus Frontend for react keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "build a next.js component with tailwind",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Frontend")).toBe(true)
    }))

  it.effect("surfaces Harus Design for static html website requests", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "make html website in Downloads folder with only 1 html file",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Design")).toBe(true)
      expect(attachments.some((attachment) => attachment.skillName === "Harus Frontend")).toBe(false)
    }))

  it.effect("surfaces Harus Design for harus branding requests", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "build the page using harus design and v2 tokens",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Design")).toBe(true)
    }))

  it.effect("surfaces Harus Design for ui polish keywords", () =>
    Effect.sync(() => {
      resetSentAutoCapabilities()
      const attachments = resolveAutoCapabilityAttachments({
        userText: "polish the ui and improve accessibility with wcag checks",
        toolNames: [],
        disabled: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Design")).toBe(true)
    }))

  it.effect("surfaces Harus Simplify for refactor keywords", () =>
    Effect.gen(function* () {
      resetSentAutoCapabilities()
      setTestDisabledHarusCapabilities([])
      const attachments = yield* getAutoCapabilityAttachments({
        userText: "simplify this over-engineered module and remove dead code",
        toolNames: [],
      })
      expect(attachments.some((attachment) => attachment.skillName === "Harus Simplify")).toBe(true)
    }))

  test("does not resurface same capability in one session", () => {
    resetSentAutoCapabilities()
    resolveAutoCapabilityAttachments({
      userText: "SEO landing page CRO audit",
      toolNames: [],
      disabled: [],
    })
    const second = resolveAutoCapabilityAttachments({
      userText: "another marketing funnel question",
      toolNames: [],
      disabled: [],
    })
    expect(second).toHaveLength(0)
    expect(getSentAutoCapabilities().has(HARUS_CAPABILITY_IDS.marketing)).toBe(true)
  })
})
