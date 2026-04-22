# AI Skills Core

<p align="center">
  <img src="./docs/assets/gutu-mascot.png" alt="Gutu mascot" width="220" />
</p>

Typed governed skills, runtime-imported local skill contracts, assignment sync, and agent-profile publishing for the hardened Gutu AI stack.

![Maturity: Hardened](https://img.shields.io/badge/Maturity-Hardened-0f766e) ![Verification: Docs+Build+Typecheck+Lint+Test+Contracts+Integration+Migrations](https://img.shields.io/badge/Verification-Docs%2BBuild%2BTypecheck%2BLint%2BTest%2BContracts%2BIntegration%2BMigrations-6b7280) ![DB: postgres+sqlite](https://img.shields.io/badge/DB-postgres%2Bsqlite-2563eb) ![Integration Model: Actions+Resources+Builders+UI](https://img.shields.io/badge/Integration%20Model-Actions%2BResources%2BBuilders%2BUI-6b7280)

**Maturity Tier:** `Hardened`

## Part Of The Gutu Stack

| Aspect | Value |
| --- | --- |
| Repo kind | First-party plugin |
| Domain group | AI Systems |
| Primary focus | typed skills, governed skill installs, assignment policy, agent profiles |
| Best when | You want `crewAI`-style skills and agent composition without losing schema, permissions, rollout, and audit control. |
| Composes through | Actions+Resources+Builders+UI |

- `ai-skills-core` gives the platform a first-class skill ontology instead of leaving skills as loose prompts or markdown fragments.
- `company-builder-core` consumes this layer; it does not redefine skills locally.

## What It Does Now

- Exports 5 governed actions: `ai.skills.publish`, `ai.skills.install`, `ai.skills.import-local`, `ai.skill-assignments.sync`, `ai.agent-profiles.publish`.
- Owns 4 public resources: `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles`.
- Adds a `skills` workspace plus `skill-builder` and `agent-builder` under `tools`.
- Persists risk class, scopes, idempotency, retry posture, sandbox profile, rollout stage, and observability tags in the skill model.
- Persists runtime-import provenance for locally discovered skills and richer agent-profile runtime settings like visibility, concurrency, env, args, and MCP config references.
- Provides the typed contract layer that Pack 0 company and department assignment flows build on while consuming governed local skill discovery from `runtime-bridge-core`.

## Maturity

`ai-skills-core` is `Hardened` because it ships durable governed contracts for skills and agent profiles, includes admin builder surfaces, and carries unit, contract, integration, and migration coverage for the public surface.

## Verified Capability Summary

- Group: **AI Systems**
- Verification surface: **Docs+Build+Typecheck+Lint+Test+Contracts+Integration+Migrations**
- Tests discovered: **6** files across unit, contract, integration, and migration lanes
- Integration model: **Actions+Resources+Builders+UI**
- Database support: **postgres + sqlite**

## Dependency And Compatibility Summary

| Field | Value |
| --- | --- |
| Package | `@plugins/ai-skills-core` |
| Manifest ID | `ai-skills-core` |
| Repo | `gutu-plugin-ai-skills-core` |
| Depends On | `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `runtime-bridge-core` |
| Requested Capabilities | `ui.register.admin`, `api.rest.mount`, `data.write.ai` |
| Provided Capabilities | `ai.skills`, `ai.skill-assignments`, `ai.agent-profiles` |
| Runtime | bun>=1.3.12 |
| Database | postgres, sqlite |
| Integration Model | Actions+Resources+Builders+UI |

## Capability Matrix

| Surface | Count | Details |
| --- | --- | --- |
| Actions | 5 | `ai.skills.publish`, `ai.skills.install`, `ai.skills.import-local`, `ai.skill-assignments.sync`, `ai.agent-profiles.publish` |
| Resources | 4 | `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles` |
| Builders | 2 | `skill-builder`, `agent-builder` |
| Workspaces | 1 | `skills` |
| UI | Present | skills registry, builders, admin commands |

## Quick Start For Integrators

Use this repo inside a compatible Gutu workspace so its `workspace:*` dependencies resolve truthfully.

```bash
bun install
bun run build
bun run test
bun run docs:check
```

```ts
import {
  manifest,
  publishSkillAction,
  importLocalSkillAction,
  syncSkillAssignmentsAction,
  SkillResource,
  AgentProfileResource
} from "@plugins/ai-skills-core";

console.log(manifest.id);
console.log(publishSkillAction.id);
console.log(importLocalSkillAction.id);
console.log(syncSkillAssignmentsAction.id);
console.log(SkillResource.id, AgentProfileResource.id);
```

## Current Test Coverage

- Root verification scripts: `bun run build`, `bun run typecheck`, `bun run lint`, `bun run test`, `bun run test:contracts`, `bun run test:integration`, `bun run test:migrations`, `bun run test:unit`, `bun run docs:check`
- Unit files: 2
- Contracts files: 2
- Integration files: 1
- Migrations files: 1

## Known Boundaries And Non-Goals

- This plugin defines governed skill contracts; it does not execute long-running agent orchestration by itself.
- Runtime execution modes, approvals, replay, and evidence remain in `ai-core`.
- Connector authorization and webhook ingress remain in `integration-core`.
- Local skill discovery and runtime sessions remain owned by `runtime-bridge-core`; this plugin governs their import and publication posture.

## Recommended Next Milestones

- Add richer skill simulation and dry-run evidence before publish.
- Add skill rollout rings and direct linkage to `ai-evals` promotions.
- Expand import/export for reusable skill packs and signed catalog delivery.
- Add deeper denial-policy authoring for team, department, environment, and runtime scoping.

## More Docs

See [DEVELOPER.md](./DEVELOPER.md), [TODO.md](./TODO.md), [SECURITY.md](./SECURITY.md), and [CONTRIBUTING.md](./CONTRIBUTING.md).
