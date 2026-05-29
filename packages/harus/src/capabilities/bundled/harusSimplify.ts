import { HARUS_CAPABILITY_IDS } from "../ids"
import { primaryBootstrap } from "../primaryBootstrap"
import type { AutoCapabilityDefinition } from "../types"

const SIMPLIFY_RE =
  /\b(simplify|reduce complexity|refactor (?:this|for clarity)|dead code|remove duplication|clean[\s-]?up (?:this )?code|yagni|over[- ]?engineered|too many abstractions|slim down|too complex|bloated|unnecessary (?:complexity|abstractions?|layers))\b/i

export const harusSimplifyCapability: AutoCapabilityDefinition = {
  id: HARUS_CAPABILITY_IDS.simplify,
  displayName: "Harus Simplify",
  description: "Reduce complexity and remove dead code",
  priority: 55,
  shouldActivate(ctx) {
    return SIMPLIFY_RE.test(ctx.userText) || primaryBootstrap(ctx)
  },
  getContent() {
    return `# Harus Simplify

Built-in Skill \`simplify\` (from openclaude/harus lineage) + antigravity **refactoring** playbooks.

## Workflow

1. **Understand** — what behavior must stay? write down invariants.
2. **Delete** — remove unused code, imports, and flags first.
3. **Inline** — collapse single-use helpers unless name clarifies a real boundary.
4. **Verify** — tests + typecheck; behavior unchanged.

## Rules

- Smallest diff that reduces complexity — no drive-by feature adds.
- Do not extract new abstractions during a simplify pass.
- Prefer early returns over nested conditionals (match harus AGENTS.md).

## Distinction

| Pack | Focus |
|------|-------|
| **Harus Simplify** | Shrink and clarify existing code |
| **Harus Code Review** | Review others' diffs |
| **Harus Superpowers** | Plan before large features |
`
  },
}
