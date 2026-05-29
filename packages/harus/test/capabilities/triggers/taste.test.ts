import { describe, expect, test } from "bun:test"
import { matchesHarusTasteCapability } from "../../../src/capabilities/triggers/taste"

describe("matchesHarusTasteCapability", () => {
  test("matches taste-skill and anti-slop phrases", () => {
    expect(matchesHarusTasteCapability("use taste-skill for this landing page")).toBe(true)
    expect(matchesHarusTasteCapability("harus-taste — no generic AI slop")).toBe(true)
    expect(matchesHarusTasteCapability("make this dashboard look premium")).toBe(true)
  })

  test("does not match unrelated backend work", () => {
    expect(matchesHarusTasteCapability("fix the postgres migration")).toBe(false)
  })
})
