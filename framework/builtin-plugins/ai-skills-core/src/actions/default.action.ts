import { defineAction } from "@platform/schema";
import { z } from "zod";

import {
  importLocalSkill,
  installSkill,
  publishAgentProfile,
  publishSkill,
  syncSkillAssignments
} from "../services/main.service";

export const publishSkillAction = defineAction({
  id: "ai.skills.publish",
  input: z.object({
    tenantId: z.string().min(2),
    actorId: z.string().min(2),
    skillId: z.string().min(2),
    label: z.string().min(2),
    version: z.string().min(1),
    schemaRef: z.string().min(2),
    riskClass: z.enum(["low", "moderate", "high", "critical"]),
    scopes: z.array(z.string().min(2)).min(1),
    idempotent: z.boolean(),
    retryPolicy: z.enum(["none", "safe-retry", "bounded-retry"]),
    sandboxProfile: z.enum(["none", "browser", "code", "restricted"]),
    observabilityTags: z.array(z.string().min(2)).min(1),
    mockHarnessId: z.string().min(2),
    rolloutStage: z.enum(["draft", "shadow", "canary", "stable"]),
    connectorIds: z.array(z.string().min(2)).optional(),
    changelog: z.string().min(3),
    testEvidence: z.array(z.string().min(2)).optional()
  }),
  output: z.object({
    ok: z.literal(true),
    skillId: z.string(),
    versionId: z.string(),
    status: z.enum(["draft", "published"])
  }),
  permission: "ai.skills.publish",
  idempotent: false,
  audit: true,
  handler: ({ input }) => publishSkill(input)
});

export const installSkillAction = defineAction({
  id: "ai.skills.install",
  input: z.object({
    tenantId: z.string().min(2),
    actorId: z.string().min(2),
    skillId: z.string().min(2),
    targetType: z.enum(["department", "role", "agent-profile"]),
    targetId: z.string().min(2),
    mode: z.enum(["required", "optional", "denied"])
  }),
  output: z.object({
    ok: z.literal(true),
    assignmentId: z.string(),
    mode: z.enum(["required", "optional", "denied"])
  }),
  permission: "ai.skills.install",
  idempotent: true,
  audit: true,
  handler: ({ input }) => installSkill(input)
});

export const importLocalSkillAction = defineAction({
  id: "ai.skills.import-local",
  input: z.object({
    tenantId: z.string().min(2),
    actorId: z.string().min(2),
    runtimeId: z.string().min(2),
    sourceId: z.string().min(2),
    skillId: z.string().min(2),
    riskClass: z.enum(["low", "moderate", "high", "critical"]),
    scopes: z.array(z.string().min(2)).min(1),
    sandboxProfile: z.enum(["none", "browser", "code", "restricted"]),
    connectorIds: z.array(z.string().min(2)).optional(),
    changelog: z.string().min(3),
    testEvidence: z.array(z.string().min(2)).optional()
  }),
  output: z.object({
    ok: z.literal(true),
    skillId: z.string(),
    sourceId: z.string(),
    status: z.enum(["published"])
  }),
  permission: "ai.skills.import-local",
  idempotent: true,
  audit: true,
  handler: ({ input }) => importLocalSkill(input)
});

export const syncSkillAssignmentsAction = defineAction({
  id: "ai.skill-assignments.sync",
  input: z.object({
    tenantId: z.string().min(2),
    actorId: z.string().min(2),
    skillId: z.string().min(2),
    targets: z.array(
      z.object({
        targetType: z.enum(["department", "role", "agent-profile"]),
        targetId: z.string().min(2),
        mode: z.enum(["required", "optional", "denied"])
      })
    )
  }),
  output: z.object({
    ok: z.literal(true),
    skillId: z.string(),
    assignmentCount: z.number().int().nonnegative()
  }),
  permission: "ai.skill-assignments.sync",
  idempotent: true,
  audit: true,
  handler: ({ input }) => syncSkillAssignments(input)
});

export const publishAgentProfileAction = defineAction({
  id: "ai.agent-profiles.publish",
  input: z.object({
    tenantId: z.string().min(2),
    actorId: z.string().min(2),
    profileId: z.string().min(2),
    label: z.string().min(2),
    skillIds: z.array(z.string().min(2)).min(1),
    workflowIds: z.array(z.string().min(2)).min(1),
    knowledgeCollectionIds: z.array(z.string().min(2)).min(1),
    executionMode: z.enum(["deterministic", "bounded-agent", "human-task", "sandbox", "strict-process", "exploratory"]),
    hireMode: z.enum(["template", "repo", "operator"]),
    repositoryRef: z.string().min(2).optional(),
    ownerDepartment: z.string().min(2),
    visibility: z.enum(["workspace", "private"]).optional(),
    maxConcurrentTasks: z.number().int().positive().optional(),
    customEnv: z.array(z.string().min(2)).optional(),
    customArgs: z.array(z.string().min(1)).optional(),
    mcpConfigRefs: z.array(z.string().min(2)).optional(),
    archived: z.boolean().optional()
  }),
  output: z.object({
    ok: z.literal(true),
    profileId: z.string(),
    status: z.enum(["draft", "published"])
  }),
  permission: "ai.agent-profiles.publish",
  idempotent: true,
  audit: true,
  handler: ({ input }) => publishAgentProfile(input)
});

export const aiSkillsActions = [
  publishSkillAction,
  installSkillAction,
  importLocalSkillAction,
  syncSkillAssignmentsAction,
  publishAgentProfileAction
] as const;
