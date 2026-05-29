import { harusSubagentsCapability } from "./bundled/harusSubagents"
import { harusAntigravityCapability } from "./bundled/harusAntigravity"
import { harusAwsCapability } from "./bundled/harusAws"
import { harusBrowserCapability } from "./bundled/harusBrowser"
import { harusCodeReviewCapability } from "./bundled/harusCodeReview"
import { harusContext7Capability } from "./bundled/harusContext7"
import { harusDevToolsCapability } from "./bundled/harusDevTools"
import { harusDocsCapability } from "./bundled/harusDocs"
import { harusDesignCapability } from "./bundled/harusDesign"
import { harusTasteCapability } from "./bundled/harusTaste"
import { harusFrontendCapability } from "./bundled/harusFrontend"
import { harusGraphifyCapability } from "./bundled/harusGraphify"
import { harusMemoryCapability } from "./bundled/harusMemory"
import { harusProductivityCapability } from "./bundled/harusProductivity"
import { harusObsidianCapability } from "./bundled/harusObsidian"
import { harusSelfImprovementCapability } from "./bundled/harusSelfImprovement"
import { harusSecurityCapability } from "./bundled/harusSecurity"
import { harusSimplifyCapability } from "./bundled/harusSimplify"
import { harusSuperpowersCapability } from "./bundled/harusSuperpowers"
import { harusTestingCapability } from "./bundled/harusTesting"
import { harusScraperCapability } from "./bundled/harusScraper"
import { CATALOG_CAPABILITIES } from "./bundled/harusCatalogs"
import type { AutoCapabilityDefinition } from "./types"

export const BUNDLED_AUTO_CAPABILITIES: AutoCapabilityDefinition[] = [
  harusBrowserCapability,
  harusAntigravityCapability,
  harusGraphifyCapability,
  harusProductivityCapability,
  ...CATALOG_CAPABILITIES,
  harusSubagentsCapability,
  harusSuperpowersCapability,
  harusSecurityCapability,
  harusDevToolsCapability,
  harusTestingCapability,
  harusCodeReviewCapability,
  harusAwsCapability,
  harusDocsCapability,
  harusDesignCapability,
  harusTasteCapability,
  harusFrontendCapability,
  harusContext7Capability,
  harusObsidianCapability,
  harusMemoryCapability,
  harusSelfImprovementCapability,
  harusSimplifyCapability,
  harusScraperCapability,
]

export function getHarusCapabilityById(id: string): AutoCapabilityDefinition | undefined {
  return BUNDLED_AUTO_CAPABILITIES.find((cap) => cap.id === id)
}
