import { describe, expect, test } from "bun:test"
import { harusCapabilityMetadata, listHarusCapabilityBadges } from "../src/capability-display"

describe("capability-display", () => {
  test("lists unique capability badges from synthetic text parts", () => {
    const parts = [
      {
        type: "text",
        synthetic: true,
        metadata: harusCapabilityMetadata("harus-design", "Harus Design"),
      },
      {
        type: "text",
        synthetic: true,
        metadata: harusCapabilityMetadata("harus-design", "Harus Design"),
      },
      { type: "text", synthetic: false, text: "build a landing page" },
    ]

    expect(listHarusCapabilityBadges(parts)).toEqual([{ id: "harus-design", label: "Harus Design" }])
  })
})
