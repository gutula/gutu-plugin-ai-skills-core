# AI Skills Core TODO

**Maturity Tier:** `Hardened`

## Shipped Now

- Added governed resources for skills, skill versions, assignments, and agent profiles.
- Added publish/install/import/sync action contracts for skill and agent lifecycle management.
- Added `skills` workspace plus `skill-builder` and `agent-builder`.
- Added governed import of runtime-discovered local skills through `runtime-bridge-core`.
- Added richer agent-profile runtime posture fields for visibility, concurrency, env, args, and MCP references.
- Added integration and migration coverage so the skill layer can safely back Company Builder and future packs.

## Current Gaps

- Skill simulation and publish evidence are still lightweight compared with the richer rollout machinery now available in `ai-evals`.
- Signed import/export for reusable skill packs is not wired yet.
- Environment-specific allow and deny rules can go deeper.
- Local skill import still assumes trusted workspace metadata rather than signed source bundles.

## Recommended Next

- Link skill publish directly to rollout rings and online evidence in `ai-evals`.
- Add simulation, diff, and approval workflows for skill-version publish.
- Add signed catalog install flows for reusable governed skill packs.
- Add stronger environment and connector-scope binding rules for skill execution.
- Add signed provenance and attestation for imported local skills before cross-tenant promotion.

## Later / Optional

- Skill marketplace UX once signed package delivery stabilizes.
- External authoring adapters beyond the current admin builder surfaces.
