# AI Skills Core Flows

## Happy paths

- `ai.skills.publish`: Governed action exported by this plugin.
- `ai.skills.install`: Governed action exported by this plugin.
- `ai.skills.import-local`: Governed action exported by this plugin.
- `ai.skill-assignments.sync`: Governed action exported by this plugin.
- `ai.agent-profiles.publish`: Governed action exported by this plugin.

## Operational scenario matrix

- No operational scenario catalog is exported today.

## Action-level flows

### `ai.skills.publish`

Governed action exported by this plugin.

Permission: `ai.skills.publish`

Business purpose: Expose the plugin’s write boundary through a validated, auditable action contract.

Preconditions:

- Caller input must satisfy the action schema exported by the plugin.
- The caller must satisfy the declared permission and any host-level installation constraints.
- Integration should honor the action’s non-idempotent semantics.

Side effects:

- Mutates or validates state owned by `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles`.

Forbidden shortcuts:

- Do not bypass the action contract with undocumented service mutations in application code.
- Do not document extra hooks, retries, or lifecycle semantics unless they are explicitly exported here.


### `ai.skills.install`

Governed action exported by this plugin.

Permission: `ai.skills.install`

Business purpose: Expose the plugin’s write boundary through a validated, auditable action contract.

Preconditions:

- Caller input must satisfy the action schema exported by the plugin.
- The caller must satisfy the declared permission and any host-level installation constraints.
- Integration should honor the action’s idempotent semantics.

Side effects:

- Mutates or validates state owned by `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles`.

Forbidden shortcuts:

- Do not bypass the action contract with undocumented service mutations in application code.
- Do not document extra hooks, retries, or lifecycle semantics unless they are explicitly exported here.


### `ai.skills.import-local`

Governed action exported by this plugin.

Permission: `ai.skills.import-local`

Business purpose: Expose the plugin’s write boundary through a validated, auditable action contract.

Preconditions:

- Caller input must satisfy the action schema exported by the plugin.
- The caller must satisfy the declared permission and any host-level installation constraints.
- Integration should honor the action’s idempotent semantics.

Side effects:

- Mutates or validates state owned by `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles`.

Forbidden shortcuts:

- Do not bypass the action contract with undocumented service mutations in application code.
- Do not document extra hooks, retries, or lifecycle semantics unless they are explicitly exported here.


### `ai.skill-assignments.sync`

Governed action exported by this plugin.

Permission: `ai.skill-assignments.sync`

Business purpose: Expose the plugin’s write boundary through a validated, auditable action contract.

Preconditions:

- Caller input must satisfy the action schema exported by the plugin.
- The caller must satisfy the declared permission and any host-level installation constraints.
- Integration should honor the action’s idempotent semantics.

Side effects:

- Mutates or validates state owned by `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles`.

Forbidden shortcuts:

- Do not bypass the action contract with undocumented service mutations in application code.
- Do not document extra hooks, retries, or lifecycle semantics unless they are explicitly exported here.


### `ai.agent-profiles.publish`

Governed action exported by this plugin.

Permission: `ai.agent-profiles.publish`

Business purpose: Expose the plugin’s write boundary through a validated, auditable action contract.

Preconditions:

- Caller input must satisfy the action schema exported by the plugin.
- The caller must satisfy the declared permission and any host-level installation constraints.
- Integration should honor the action’s idempotent semantics.

Side effects:

- Mutates or validates state owned by `ai.skills`, `ai.skill-versions`, `ai.skill-assignments`, `ai.agent-profiles`.

Forbidden shortcuts:

- Do not bypass the action contract with undocumented service mutations in application code.
- Do not document extra hooks, retries, or lifecycle semantics unless they are explicitly exported here.


## Cross-package interactions

- Direct dependencies: `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `runtime-bridge-core`
- Requested capabilities: `ui.register.admin`, `api.rest.mount`, `data.write.ai`
- Integration model: Actions+Resources+UI
- ERPNext doctypes used as parity references: none declared
- Recovery ownership should stay with the host orchestration layer when the plugin does not explicitly export jobs, workflows, or lifecycle events.
