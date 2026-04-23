# AI Skills Core TODO

**Maturity Tier:** `Hardened`

## Shipped Now

- Exports 5 governed actions: `ai.skills.publish`, `ai.skills.install`, `ai.skills.import-local`, `ai.skill-assignments.sync`, `ai.agent-profiles.publish`.
- Owns 4 resource contracts: `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles`.
- Adds richer admin workspace contributions on top of the base UI surface.
- Defines a durable data schema contract even though no explicit SQL helper module is exported.

## Current Gaps

- No standalone plugin-owned event, job, or workflow catalog is exported yet; compose it through actions, resources, and the surrounding Gutu runtime.
- The repo does not yet export a domain parity catalog with owned entities, reports, settings surfaces, and exception queues.

## Recommended Next

- Deepen skill provenance and release evidence once more production runtimes depend on packaged skills.
- Add stronger diagnostics around skill compatibility and dependency drift as the skill catalog grows.
- Add deeper provider, persistence, or evaluation integrations only where the shipped control-plane contracts already prove stable.
- Expand operator diagnostics and release gating where the current lifecycle already exposes strong evidence paths.
- Promote important downstream reactions into explicit commands, jobs, or workflow steps instead of relying on implicit coupling.

## Later / Optional

- More connector breadth, richer evaluation libraries, and domain-specific copilots after the baseline contracts settle.
