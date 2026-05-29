import { Effect } from "effect"

import * as Log from "@harus-ai/core/util/log"

import { ALL_HARUS_CAPABILITY_IDS, type HarusCapabilityId } from "./ids"

import { BUNDLED_AUTO_CAPABILITIES } from "./registry"

import { getDisabledHarusCapabilityIds } from "./settings"
import { normalizeHarusTokenMode, resolveCapabilityLimits, type HarusTokenMode } from "./tokenMode"
import { Config } from "@/config/config"

import type { AutoCapabilityAttachment, AutoCapabilityContext, AutoCapabilityDefinition } from "./types"



const log = Log.create({ service: "capabilities" })



export const MAX_PER_TURN = 2
export const MAX_BOOTSTRAP_TURN = 6



const sentByAgent = new Map<string, Set<HarusCapabilityId>>()



export function resetSentAutoCapabilities(agentKey = ""): void {

  sentByAgent.delete(agentKey)

}



export function getSentAutoCapabilities(agentKey = ""): Set<HarusCapabilityId> {

  return new Set(sentByAgent.get(agentKey) ?? [])

}



export function resolveAutoCapabilityAttachments(options: {

  userText: string | null

  toolNames: string[]

  agentKey?: string

  agentMode?: AutoCapabilityContext["agentMode"]

  autoSubagents?: boolean

  autoCapabilities?: boolean

  tokenMode?: HarusTokenMode

  disabled?: HarusCapabilityId[]

}): AutoCapabilityAttachment[] {

  const text = options.userText?.trim() ?? ""

  if (!text) return []



  const agentKey = options.agentKey ?? ""

  const sent = sentByAgent.get(agentKey) ?? new Set<HarusCapabilityId>()

  if (!sentByAgent.has(agentKey)) sentByAgent.set(agentKey, sent)



  const disabled = new Set(options.disabled ?? [])

  const bootstrap =

    sent.size === 0 && options.agentMode === "primary" && options.autoCapabilities !== false

  const ctx: AutoCapabilityContext = {

    userText: text,

    toolNames: options.toolNames,

    agentMode: options.agentMode,

    autoSubagents: options.autoSubagents,

    autoCapabilities: options.autoCapabilities,

    bootstrap,

  }



  const matched = BUNDLED_AUTO_CAPABILITIES.filter(

    (cap) => !disabled.has(cap.id) && !sent.has(cap.id) && cap.shouldActivate(ctx),

  ).sort((a, b) => b.priority - a.priority)



  if (matched.length === 0) return []



  const limits = resolveCapabilityLimits(normalizeHarusTokenMode(options.tokenMode))

  const toSend = matched.slice(0, bootstrap ? limits.maxBootstrap : limits.maxPerTurn)

  for (const cap of toSend) sent.add(cap.id)



  log.info("auto capabilities", {

    sent: toSend.map((cap) => cap.id),

    bootstrap,

    session: [...sent],

  })



  return toSend.map((cap) => ({

    skillName: cap.displayName,

    capabilityId: cap.id,

    content: cap.getContent(),

  }))

}



export const getAutoCapabilityAttachments = Effect.fn("HarusCapabilities.getAttachments")(function* (options: {
  userText: string | null
  toolNames: string[]
  agentKey?: string
  agentMode?: AutoCapabilityContext["agentMode"]
  autoSubagents?: boolean
  autoCapabilities?: boolean
}) {
  const config = yield* Config.Service
  const cfg = yield* config.get()
  const disabled = yield* getDisabledHarusCapabilityIds()
  return resolveAutoCapabilityAttachments({
    ...options,
    disabled,
    tokenMode: cfg.harusCapabilities?.tokenMode,
  })
})


