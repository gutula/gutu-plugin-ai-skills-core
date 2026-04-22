import { describe, expect, it } from "bun:test";
import { getTableColumns } from "drizzle-orm";

import { aiAgentProfiles, aiSkillAssignments, aiSkillVersions, aiSkills } from "../../db/schema";

describe("ai-skills schema coverage", () => {
  it("captures skills, versions, assignments, and agent profiles", () => {
    expect(Object.keys(getTableColumns(aiSkills))).toEqual([
      "id",
      "tenantId",
      "label",
      "status",
      "origin",
      "schemaRef",
      "riskClass",
      "scopeCount",
      "connectorCount",
      "rolloutStage",
      "sandboxProfile",
      "updatedAt"
    ]);
    expect(Object.keys(getTableColumns(aiSkillVersions))).toEqual([
      "id",
      "tenantId",
      "skillId",
      "version",
      "schemaHash",
      "changelog",
      "publishedAt"
    ]);
    expect(Object.keys(getTableColumns(aiSkillAssignments))).toEqual([
      "id",
      "tenantId",
      "skillId",
      "targetType",
      "targetId",
      "mode",
      "syncedAt"
    ]);
    expect(Object.keys(getTableColumns(aiAgentProfiles))).toEqual([
      "id",
      "tenantId",
      "label",
      "status",
      "visibility",
      "executionMode",
      "hireMode",
      "repositoryRef",
      "ownerDepartment",
      "skillCount",
      "workflowCount",
      "maxConcurrentTasks",
      "customEnvCount",
      "customArgCount",
      "mcpConfigCount",
      "archivedAt",
      "updatedAt"
    ]);
  });
});
