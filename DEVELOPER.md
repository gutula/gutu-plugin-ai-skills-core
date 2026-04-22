# AI Skills Core Developer Guide

**Maturity Tier:** `Hardened`

## Purpose And Architecture Role

`ai-skills-core` is the governed skill and agent-profile layer for the Gutu AI stack. It standardizes skills as typed, versioned platform contracts so higher-level packs can compose them without losing schema, policy, rollout, or audit guarantees.

## Repo Map

| Path | Purpose |
| --- | --- |
| `framework/builtin-plugins/ai-skills-core` | Publishable plugin package. |
| `framework/builtin-plugins/ai-skills-core/src` | Actions, resources, services, policies, and admin UI exports. |
| `framework/builtin-plugins/ai-skills-core/tests` | Unit, contract, integration, and migration coverage. |
| `framework/builtin-plugins/ai-skills-core/db/schema.ts` | Durable schema for skills, versions, assignments, and profiles. |
| `framework/builtin-plugins/ai-skills-core/docs` | Internal supporting domain docs for builders and governance rules. |

## Manifest Contract

| Field | Value |
| --- | --- |
| Package Name | `@plugins/ai-skills-core` |
| Manifest ID | `ai-skills-core` |
| Display Name | AI Skills Core |
| Kind | `plugin` |
| Trust Tier | `first-party` |
| Review Tier | `R1` |

## Dependency Graph And Capability Requests

| Field | Value |
| --- | --- |
| Depends On | `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `runtime-bridge-core` |
| Requested Capabilities | `ui.register.admin`, `api.rest.mount`, `data.write.ai` |
| Provides Capabilities | `ai.skills`, `ai.skill-assignments`, `ai.agent-profiles` |
| Owns Data | `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles` |

## Public Integration Surfaces

| Type | ID | Notes |
| --- | --- | --- |
| Action | `ai.skills.publish` | Publishes or updates a governed skill contract. |
| Action | `ai.skills.install` | Installs a skill binding for a tenant-scoped catalog target. |
| Action | `ai.skills.import-local` | Imports a runtime-discovered local skill into the governed registry. |
| Action | `ai.skill-assignments.sync` | Synchronizes required, optional, and denied skill assignments. |
| Action | `ai.agent-profiles.publish` | Publishes a governed agent profile with owned skills. |
| Resource | `ai.skills` | Skill inventory with policy, rollout, and runtime metadata. |
| Resource | `ai.skill-versions` | Versioned skill lineage and rollout state. |
| Resource | `ai.skill-assignments` | Assignment records for departments, roles, and profiles. |
| Resource | `ai.agent-profiles` | Publishable agent roster used by Company Builder. |
| Builder | `skill-builder` | Skill authoring surface under `/admin/tools/skill-builder`. |
| Builder | `agent-builder` | Agent-profile authoring surface under `/admin/tools/agent-builder`. |

## Hooks, Events, And Orchestration

- No hook bus is exported.
- Skills are composed through explicit actions, resources, and policy checks.
- `runtime-bridge-core` supplies local skill discovery records that this plugin can govern and promote.
- `company-builder-core` consumes these contracts to assign skills to departments, roles, and agent profiles.

## Storage, Schema, And Migration Notes

- Schema file: `framework/builtin-plugins/ai-skills-core/db/schema.ts`
- Durable records cover governed skills, skill versions, skill assignments, and agent profiles.
- Skill records now retain `origin`, imported runtime/source linkage, and agent-profile runtime posture such as visibility, concurrency, env, args, and MCP references.
- The seeded fixture set establishes one finance approval skill, a version, an assignment, and an agent profile for parity and regression coverage.

## Failure Modes And Recovery

- Duplicate publishes update the existing governed skill instead of creating ambiguous clones.
- Runtime-local imports reconcile back to their source record so the same local skill does not fork into multiple governed identities.
- Assignment sync keeps denied skills explicit so downstream resolution logic can reject unsafe routing.
- Agent profiles remain inert until published through the action contract, and archived profiles stay visible for audit without remaining eligible for live routing.
- Cross-tenant reads and writes are filtered by the owned tenant id in service logic and policy rules.

## Mermaid Flows

```mermaid
flowchart LR
  runtime["Runtime bridge local skill"] --> skill["Skill contract"]
  skill --> version["Skill version"]
  version --> assign["Assignment sync"]
  assign --> profile["Agent profile publish"]
  profile --> company["Company Builder consumption"]
```

## Integration Recipes

```ts
import {
  publishSkillAction,
  importLocalSkillAction,
  publishAgentProfileAction,
  SkillResource,
  AgentProfileResource
} from "@plugins/ai-skills-core";

console.log(publishSkillAction.id);
console.log(importLocalSkillAction.id);
console.log(publishAgentProfileAction.id);
console.log(SkillResource.id, AgentProfileResource.id);
```

## Test Matrix

- Root scripts: `bun run build`, `bun run typecheck`, `bun run lint`, `bun run test`, `bun run test:contracts`, `bun run test:integration`, `bun run test:migrations`, `bun run test:unit`, `bun run docs:check`
- Unit focus: skill publication, local imports, installs, assignment sync, profile publication
- Contract focus: skills workspace, builder routes, command exposure
- Integration focus: end-to-end skill import, assignment, and agent-profile orchestration

## Current Truth And Recommended Next

- Current truth: `ai-skills-core` is the platform-native governed skill ontology and the safe promotion layer for runtime-discovered local skills.
- Recommended next: add rollout-ring linkage, richer simulation evidence, and signed reusable skill packs.
