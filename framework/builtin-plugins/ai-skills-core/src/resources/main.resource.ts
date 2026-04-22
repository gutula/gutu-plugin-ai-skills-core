import { defineResource } from "@platform/schema";
import { z } from "zod";

import { aiAgentProfiles, aiSkillAssignments, aiSkillVersions, aiSkills } from "../../db/schema";

export const SkillResource = defineResource({
  id: "ai.skills",
  description: "Typed governed skill registry.",
  businessPurpose: "Track skill schemas, risk posture, rollout stage, and connector exposure before agents use them.",
  table: aiSkills,
  contract: z.object({
    id: z.string().min(2),
    tenantId: z.string().min(2),
    label: z.string().min(2),
    status: z.enum(["draft", "published"]),
    origin: z.enum(["manual", "runtime-import"]),
    schemaRef: z.string().min(2),
    riskClass: z.enum(["low", "moderate", "high", "critical"]),
    scopeCount: z.number().int().nonnegative(),
    connectorCount: z.number().int().nonnegative(),
    rolloutStage: z.enum(["draft", "shadow", "canary", "stable"]),
    sandboxProfile: z.enum(["none", "browser", "code", "restricted"]),
    updatedAt: z.string()
  }),
  fields: {
    label: { searchable: true, sortable: true, label: "Skill" },
    status: { filter: "select", label: "Status" },
    origin: { filter: "select", label: "Origin" },
    riskClass: { filter: "select", label: "Risk" },
    rolloutStage: { filter: "select", label: "Rollout" },
    sandboxProfile: { filter: "select", label: "Sandbox" },
    updatedAt: { sortable: true, label: "Updated" }
  },
  admin: {
    autoCrud: true,
    defaultColumns: ["label", "status", "origin", "riskClass", "rolloutStage", "sandboxProfile", "updatedAt"]
  },
  portal: { enabled: false },
  ai: {
    curatedReadModel: true,
    purpose: "Governed skill inventory for agents, departments, and operator builders.",
    citationLabelField: "label",
    allowedFields: ["label", "status", "origin", "schemaRef", "riskClass", "rolloutStage", "sandboxProfile", "updatedAt"]
  }
});

export const SkillVersionResource = defineResource({
  id: "ai.skill-versions",
  description: "Immutable skill publication versions.",
  businessPurpose: "Preserve the exact schema lineage and evidence behind each published skill revision.",
  table: aiSkillVersions,
  contract: z.object({
    id: z.string().min(2),
    tenantId: z.string().min(2),
    skillId: z.string().min(2),
    version: z.string().min(1),
    schemaHash: z.string().min(8),
    changelog: z.string().min(3),
    publishedAt: z.string()
  }),
  fields: {
    skillId: { searchable: true, sortable: true, label: "Skill" },
    version: { sortable: true, label: "Version" },
    schemaHash: { sortable: true, label: "Schema Hash" },
    publishedAt: { sortable: true, label: "Published" }
  },
  admin: {
    autoCrud: true,
    defaultColumns: ["skillId", "version", "schemaHash", "publishedAt"]
  },
  portal: { enabled: false },
  ai: {
    curatedReadModel: true,
    purpose: "Skill release lineage with evidence-friendly version identifiers.",
    citationLabelField: "skillId",
    allowedFields: ["skillId", "version", "schemaHash", "changelog", "publishedAt"]
  }
});

export const SkillAssignmentResource = defineResource({
  id: "ai.skill-assignments",
  description: "Assignments of governed skills to departments, roles, and agent profiles.",
  businessPurpose: "Make skill install and role-to-skill policy visible and auditable.",
  table: aiSkillAssignments,
  contract: z.object({
    id: z.string().min(2),
    tenantId: z.string().min(2),
    skillId: z.string().min(2),
    targetType: z.enum(["department", "role", "agent-profile"]),
    targetId: z.string().min(2),
    mode: z.enum(["required", "optional", "denied"]),
    syncedAt: z.string()
  }),
  fields: {
    skillId: { searchable: true, sortable: true, label: "Skill" },
    targetType: { filter: "select", label: "Target Type" },
    targetId: { searchable: true, sortable: true, label: "Target" },
    mode: { filter: "select", label: "Mode" },
    syncedAt: { sortable: true, label: "Synced" }
  },
  admin: {
    autoCrud: true,
    defaultColumns: ["skillId", "targetType", "targetId", "mode", "syncedAt"]
  },
  portal: { enabled: false },
  ai: {
    curatedReadModel: true,
    purpose: "Skill assignment and install posture for departments, roles, and agent profiles.",
    citationLabelField: "skillId",
    allowedFields: ["skillId", "targetType", "targetId", "mode", "syncedAt"]
  }
});

export const AgentProfileResource = defineResource({
  id: "ai.agent-profiles",
  description: "Governed agent hiring and profile templates.",
  businessPurpose: "Track reusable agent role profiles with skills, workflows, knowledge, and execution posture.",
  table: aiAgentProfiles,
  contract: z.object({
    id: z.string().min(2),
    tenantId: z.string().min(2),
    label: z.string().min(2),
    status: z.enum(["draft", "published"]),
    visibility: z.enum(["workspace", "private"]),
    executionMode: z.enum(["deterministic", "bounded-agent", "human-task", "sandbox", "strict-process", "exploratory"]),
    hireMode: z.enum(["template", "repo", "operator"]),
    repositoryRef: z.string().nullable(),
    ownerDepartment: z.string().min(2),
    skillCount: z.number().int().nonnegative(),
    workflowCount: z.number().int().nonnegative(),
    maxConcurrentTasks: z.number().int().positive(),
    customEnvCount: z.number().int().nonnegative(),
    customArgCount: z.number().int().nonnegative(),
    mcpConfigCount: z.number().int().nonnegative(),
    archivedAt: z.string().nullable(),
    updatedAt: z.string()
  }),
  fields: {
    label: { searchable: true, sortable: true, label: "Profile" },
    status: { filter: "select", label: "Status" },
    visibility: { filter: "select", label: "Visibility" },
    executionMode: { filter: "select", label: "Execution Mode" },
    hireMode: { filter: "select", label: "Hire Mode" },
    ownerDepartment: { searchable: true, sortable: true, label: "Department" },
    updatedAt: { sortable: true, label: "Updated" }
  },
  admin: {
    autoCrud: true,
    defaultColumns: ["label", "status", "visibility", "executionMode", "hireMode", "ownerDepartment", "updatedAt"]
  },
  portal: { enabled: false },
  ai: {
    curatedReadModel: true,
    purpose: "Agent hiring templates built from governed skills and workflows.",
    citationLabelField: "label",
    allowedFields: ["label", "status", "visibility", "executionMode", "hireMode", "repositoryRef", "ownerDepartment", "maxConcurrentTasks", "archivedAt", "updatedAt"]
  }
});

export const aiSkillsResources = [
  SkillResource,
  SkillVersionResource,
  SkillAssignmentResource,
  AgentProfileResource
] as const;
