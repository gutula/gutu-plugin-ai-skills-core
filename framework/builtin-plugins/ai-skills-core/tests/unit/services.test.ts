import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  importLocalSkill,
  installSkill,
  listAgentProfiles,
  listImportableLocalSkills,
  listSkillAssignments,
  listSkills,
  publishAgentProfile,
  publishSkill,
  syncSkillAssignments
} from "../../src/services/main.service";

describe("ai-skills-core services", () => {
  let stateDir = "";
  const previousStateDir = process.env.GUTU_STATE_DIR;

  beforeEach(() => {
    stateDir = mkdtempSync(join(tmpdir(), "gutu-ai-skills-state-"));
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

  it("publishes governed skills and reusable agent profiles", () => {
    const skill = publishSkill({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      skillId: "skill:ops-triage",
      label: "Ops Triage Skill",
      version: "v2",
      schemaRef: "schema://skills/ops-triage",
      riskClass: "moderate",
      scopes: ["queue.read", "ops.review"],
      idempotent: true,
      retryPolicy: "safe-retry",
      sandboxProfile: "none",
      observabilityTags: ["ops", "triage"],
      mockHarnessId: "mock-harness:ops-triage",
      rolloutStage: "canary",
      connectorIds: ["connector:crm"],
      changelog: "Adds canary routing.",
      testEvidence: ["eval-gate:ops-triage:v2"]
    });
    const profile = publishAgentProfile({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      profileId: "agent-profile:ops-triage",
      label: "Ops Triage Agent",
      skillIds: ["skill:ops-triage"],
      workflowIds: ["ai-run-lifecycle"],
      knowledgeCollectionIds: ["memory-collection:ops"],
      executionMode: "bounded-agent",
      hireMode: "repo",
      repositoryRef: "git://skills/ops-triage-agent",
      ownerDepartment: "Operations",
      visibility: "private",
      maxConcurrentTasks: 3,
      customEnv: ["OPS_MODE=triage"],
      customArgs: ["--safe"],
      mcpConfigRefs: ["mcp://ops"],
      archived: false
    });

    expect(skill.status).toBe("published");
    expect(profile.status).toBe("published");
    expect(listSkills().some((entry) => entry.id === "skill:ops-triage")).toBe(true);
    expect(listAgentProfiles().find((entry) => entry.id === "agent-profile:ops-triage")?.visibility).toBe("private");
  });

  it("installs and syncs skill assignments across governed targets", () => {
    publishSkill({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      skillId: "skill:routing",
      label: "Routing Skill",
      version: "v1",
      schemaRef: "schema://skills/routing",
      riskClass: "low",
      scopes: ["queue.read"],
      idempotent: true,
      retryPolicy: "none",
      sandboxProfile: "none",
      observabilityTags: ["routing"],
      mockHarnessId: "mock-harness:routing",
      rolloutStage: "stable",
      changelog: "Initial routing skill."
    });

    const install = installSkill({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      skillId: "skill:routing",
      targetType: "department",
      targetId: "department:ops",
      mode: "required"
    });
    const sync = syncSkillAssignments({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      skillId: "skill:routing",
      targets: [
        {
          targetType: "department",
          targetId: "department:ops",
          mode: "required"
        },
        {
          targetType: "role",
          targetId: "role:ops-lead",
          mode: "optional"
        }
      ]
    });

    expect(install.assignmentId).toContain("skill-assignment:");
    expect(sync.assignmentCount).toBe(2);
    expect(listSkillAssignments().filter((entry) => entry.skillId === "skill:routing")).toHaveLength(2);
  });

  it("imports a discovered local skill from the runtime bridge", () => {
    const imported = importLocalSkill({
      tenantId: "tenant-platform",
      actorId: "actor-admin",
      runtimeId: "runtime:local-dev",
      sourceId: "local-skill:ops-triage",
      skillId: "skill:ops-triage-imported",
      riskClass: "moderate",
      scopes: ["ops.review", "queue.read"],
      sandboxProfile: "code",
      changelog: "Promote local runtime skill into governed inventory."
    });

    expect(imported.status).toBe("published");
    expect(listSkills().find((entry) => entry.id === "skill:ops-triage-imported")?.origin).toBe("runtime-import");
    expect(listImportableLocalSkills().some((entry) => entry.id === "local-skill:ops-triage")).toBe(true);
  });
});
