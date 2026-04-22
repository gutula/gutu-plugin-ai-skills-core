import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  importLocalSkill,
  installSkill,
  listAgentProfiles,
  listSkillAssignments,
  listSkills,
  publishAgentProfile,
  publishSkill
} from "../../src/services/main.service";

describe("ai-skills orchestration", () => {
  let stateDir = "";
  const previousStateDir = process.env.GUTU_STATE_DIR;

  beforeEach(() => {
    stateDir = mkdtempSync(join(tmpdir(), "gutu-ai-skills-integration-"));
    process.env.GUTU_STATE_DIR = stateDir;
  });

  afterEach(() => {
    rmSync(stateDir, { recursive: true, force: true });
    if (previousStateDir === undefined) {
      delete process.env.GUTU_STATE_DIR;
      return;
    }
    process.env.GUTU_STATE_DIR = previousStateDir;
  });

  it("publishes a skill, installs it, and hires a profile using the governed package vocabulary", () => {
    publishSkill({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      skillId: "skill:customer-ops",
      label: "Customer Ops Skill",
      version: "v1",
      schemaRef: "schema://skills/customer-ops",
      riskClass: "moderate",
      scopes: ["queue.read", "customer.respond"],
      idempotent: true,
      retryPolicy: "safe-retry",
      sandboxProfile: "browser",
      observabilityTags: ["customer", "ops"],
      mockHarnessId: "mock-harness:customer-ops",
      rolloutStage: "shadow",
      connectorIds: ["connector:crm", "connector:messaging"],
      changelog: "Initial customer ops skill."
    });
    installSkill({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      skillId: "skill:customer-ops",
      targetType: "role",
      targetId: "role:support-lead",
      mode: "required"
    });
    publishAgentProfile({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      profileId: "agent-profile:customer-ops",
      label: "Customer Ops Agent",
      skillIds: ["skill:customer-ops"],
      workflowIds: ["ai-run-lifecycle"],
      knowledgeCollectionIds: ["memory-collection:ops"],
      executionMode: "sandbox",
      hireMode: "repo",
      repositoryRef: "git://agents/customer-ops",
      ownerDepartment: "Support"
    });

    expect(listSkillAssignments().some((entry) => entry.targetId === "role:support-lead")).toBe(true);
    expect(listAgentProfiles().find((entry) => entry.id === "agent-profile:customer-ops")?.executionMode).toBe("sandbox");
  });

  it("imports a discovered runtime-local skill and then hires a profile with richer settings", () => {
    importLocalSkill({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      runtimeId: "runtime:local-dev",
      sourceId: "local-skill:ops-triage",
      skillId: "skill:ops-runtime",
      riskClass: "moderate",
      scopes: ["ops.review", "queue.read"],
      sandboxProfile: "code",
      changelog: "Import runtime local skill into governed catalog."
    });
    publishAgentProfile({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      profileId: "agent-profile:ops-runtime",
      label: "Ops Runtime Agent",
      skillIds: ["skill:ops-runtime"],
      workflowIds: ["ai-run-lifecycle"],
      knowledgeCollectionIds: ["memory-collection:ops"],
      executionMode: "sandbox",
      hireMode: "operator",
      ownerDepartment: "Operations",
      visibility: "workspace",
      maxConcurrentTasks: 4,
      customEnv: ["OPS_MODE=runtime"],
      customArgs: ["--resume"],
      mcpConfigRefs: ["mcp://ops"]
    });

    expect(listSkills().find((entry) => entry.id === "skill:ops-runtime")?.origin).toBe("runtime-import");
    expect(listAgentProfiles().find((entry) => entry.id === "agent-profile:ops-runtime")?.maxConcurrentTasks).toBe(4);
  });
});
