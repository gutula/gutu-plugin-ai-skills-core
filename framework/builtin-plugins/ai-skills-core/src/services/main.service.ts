import { createHash } from "node:crypto";

import { type AgentExecutionMode, loadJsonState, updateJsonState } from "@platform/ai-runtime";
import { normalizeActionInput } from "@platform/schema";
import { discoverLocalSkill, listLocalSkillSources, type LocalSkillSourceRecord } from "@plugins/runtime-bridge-core";

export type SkillRiskClass = "low" | "moderate" | "high" | "critical";
export type SkillRolloutStage = "draft" | "shadow" | "canary" | "stable";
export type SkillAssignmentMode = "required" | "optional" | "denied";
export type SkillTargetType = "department" | "role" | "agent-profile";
export type SkillOrigin = "manual" | "runtime-import";
export type AgentProfileVisibility = "workspace" | "private";

export type GovernedSkill = {
  id: string;
  tenantId: string;
  label: string;
  status: "draft" | "published";
  version: string;
  origin: SkillOrigin;
  importedFromSourceId: string | null;
  importedFromRuntimeId: string | null;
  schemaRef: string;
  riskClass: SkillRiskClass;
  scopes: string[];
  idempotent: boolean;
  retryPolicy: "none" | "safe-retry" | "bounded-retry";
  sandboxProfile: "none" | "browser" | "code" | "restricted";
  observabilityTags: string[];
  mockHarnessId: string;
  rolloutStage: SkillRolloutStage;
  connectorIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type SkillVersionRecord = {
  id: string;
  tenantId: string;
  skillId: string;
  version: string;
  changelog: string;
  schemaHash: string;
  testEvidence: string[];
  publishedAt: string;
};

export type SkillAssignmentRecord = {
  id: string;
  tenantId: string;
  skillId: string;
  targetType: SkillTargetType;
  targetId: string;
  mode: SkillAssignmentMode;
  syncedAt: string;
};

export type AgentProfileRecord = {
  id: string;
  tenantId: string;
  label: string;
  status: "draft" | "published";
  visibility: AgentProfileVisibility;
  skillIds: string[];
  workflowIds: string[];
  knowledgeCollectionIds: string[];
  executionMode: AgentExecutionMode;
  hireMode: "template" | "repo" | "operator";
  repositoryRef: string | null;
  ownerDepartment: string;
  maxConcurrentTasks: number;
  customEnv: string[];
  customArgs: string[];
  mcpConfigRefs: string[];
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type AiSkillsState = {
  skills: GovernedSkill[];
  skillVersions: SkillVersionRecord[];
  assignments: SkillAssignmentRecord[];
  agentProfiles: AgentProfileRecord[];
};

export type PublishSkillInput = {
  tenantId: string;
  actorId: string;
  skillId: string;
  label: string;
  version: string;
  schemaRef: string;
  riskClass: SkillRiskClass;
  scopes: string[];
  idempotent: boolean;
  retryPolicy: GovernedSkill["retryPolicy"];
  sandboxProfile: GovernedSkill["sandboxProfile"];
  observabilityTags: string[];
  mockHarnessId: string;
  rolloutStage: SkillRolloutStage;
  connectorIds?: string[] | undefined;
  changelog: string;
  testEvidence?: string[] | undefined;
};

export type ImportLocalSkillInput = {
  tenantId: string;
  actorId: string;
  runtimeId: string;
  sourceId: string;
  skillId: string;
  riskClass: SkillRiskClass;
  scopes: string[];
  sandboxProfile: GovernedSkill["sandboxProfile"];
  connectorIds?: string[] | undefined;
  changelog: string;
  testEvidence?: string[] | undefined;
};

export type InstallSkillInput = {
  tenantId: string;
  actorId: string;
  skillId: string;
  targetType: SkillTargetType;
  targetId: string;
  mode: SkillAssignmentMode;
};

export type SyncSkillAssignmentsInput = {
  tenantId: string;
  actorId: string;
  skillId: string;
  targets: Array<{
    targetType: SkillTargetType;
    targetId: string;
    mode: SkillAssignmentMode;
  }>;
};

export type PublishAgentProfileInput = {
  tenantId: string;
  actorId: string;
  profileId: string;
  label: string;
  skillIds: string[];
  workflowIds: string[];
  knowledgeCollectionIds: string[];
  executionMode: AgentExecutionMode;
  hireMode: AgentProfileRecord["hireMode"];
  repositoryRef?: string | undefined;
  ownerDepartment: string;
  visibility?: AgentProfileVisibility | undefined;
  maxConcurrentTasks?: number | undefined;
  customEnv?: string[] | undefined;
  customArgs?: string[] | undefined;
  mcpConfigRefs?: string[] | undefined;
  archived?: boolean | undefined;
};

const aiSkillsStateFile = "ai-skills-core.json";

function seedAiSkillsState(): AiSkillsState {
  return normalizeAiSkillsState({
    skills: [
      {
        id: "skill:finance-approval",
        tenantId: "tenant-platform",
        label: "Finance Approval Skill",
        status: "published",
        version: "v1",
        origin: "manual",
        importedFromSourceId: null,
        importedFromRuntimeId: null,
        schemaRef: "schema://skills/finance-approval",
        riskClass: "high",
        scopes: ["finance.approve", "company.queue.read"],
        idempotent: true,
        retryPolicy: "bounded-retry",
        sandboxProfile: "restricted",
        observabilityTags: ["finance", "approval", "paperclip-parity"],
        mockHarnessId: "mock-harness:finance-approval",
        rolloutStage: "stable",
        connectorIds: ["connector:erp"],
        createdAt: "2026-04-22T12:00:00.000Z",
        updatedAt: "2026-04-22T12:10:00.000Z"
      }
    ],
    skillVersions: [
      {
        id: "skill-version:finance-approval:v1",
        tenantId: "tenant-platform",
        skillId: "skill:finance-approval",
        version: "v1",
        changelog: "Initial governed finance approval skill.",
        schemaHash: hashSchema("schema://skills/finance-approval"),
        testEvidence: ["eval-gate:finance-approval:v1", "mock-harness:finance-approval"],
        publishedAt: "2026-04-22T12:10:00.000Z"
      }
    ],
    assignments: [
      {
        id: "skill-assignment:finance-role",
        tenantId: "tenant-platform",
        skillId: "skill:finance-approval",
        targetType: "role",
        targetId: "role:finance-lead",
        mode: "required",
        syncedAt: "2026-04-22T12:11:00.000Z"
      }
    ],
    agentProfiles: [
      {
        id: "agent-profile:finance-reviewer",
        tenantId: "tenant-platform",
        label: "Finance Reviewer",
        status: "published",
        visibility: "workspace",
        skillIds: ["skill:finance-approval"],
        workflowIds: ["company-work-intake", "ai-run-lifecycle"],
        knowledgeCollectionIds: ["memory-collection:kb"],
        executionMode: "bounded-agent",
        hireMode: "template",
        repositoryRef: null,
        ownerDepartment: "Finance",
        maxConcurrentTasks: 2,
        customEnv: ["FINANCE_MODE=strict"],
        customArgs: ["--approval-required"],
        mcpConfigRefs: ["mcp://finance"],
        archivedAt: null,
        createdAt: "2026-04-22T12:12:00.000Z",
        updatedAt: "2026-04-22T12:12:00.000Z"
      }
    ]
  });
}

function loadAiSkillsState(): AiSkillsState {
  return normalizeAiSkillsState(loadJsonState(aiSkillsStateFile, seedAiSkillsState));
}

function persistAiSkillsState(updater: (state: AiSkillsState) => AiSkillsState): AiSkillsState {
  return normalizeAiSkillsState(updateJsonState(aiSkillsStateFile, seedAiSkillsState, updater));
}

export function listSkills(): GovernedSkill[] {
  return loadAiSkillsState().skills.sort((left, right) => left.label.localeCompare(right.label));
}

export function listSkillVersions(): SkillVersionRecord[] {
  return loadAiSkillsState().skillVersions.sort((left, right) => right.publishedAt.localeCompare(left.publishedAt));
}

export function listSkillAssignments(): SkillAssignmentRecord[] {
  return loadAiSkillsState().assignments.sort((left, right) => right.syncedAt.localeCompare(left.syncedAt));
}

export function listAgentProfiles(): AgentProfileRecord[] {
  return loadAiSkillsState().agentProfiles.sort((left, right) => left.label.localeCompare(right.label));
}

export function listImportableLocalSkills(): LocalSkillSourceRecord[] {
  return listLocalSkillSources().filter((source) => source.status !== "stale");
}

export function getAiSkillsOverview() {
  const state = loadAiSkillsState();
  const localSkills = listLocalSkillSources();
  return {
    totals: {
      skills: state.skills.length,
      publishedSkills: state.skills.filter((skill) => skill.status === "published").length,
      assignments: state.assignments.length,
      agentProfiles: state.agentProfiles.length,
      localSkillSources: localSkills.length,
      importedLocalSkills: state.skills.filter((skill) => skill.origin === "runtime-import").length
    },
    riskySkills: state.skills.filter((skill) => skill.riskClass === "high" || skill.riskClass === "critical").length,
    rolloutStages: summarizeCounts(state.skills.map((skill) => skill.rolloutStage))
  };
}

export function publishSkill(input: PublishSkillInput) {
  normalizeActionInput(input);
  return persistPublishedSkill({
    tenantId: input.tenantId,
    skillId: input.skillId,
    label: input.label,
    version: input.version,
    origin: "manual",
    importedFromSourceId: null,
    importedFromRuntimeId: null,
    schemaRef: input.schemaRef,
    riskClass: input.riskClass,
    scopes: input.scopes,
    idempotent: input.idempotent,
    retryPolicy: input.retryPolicy,
    sandboxProfile: input.sandboxProfile,
    observabilityTags: input.observabilityTags,
    mockHarnessId: input.mockHarnessId,
    rolloutStage: input.rolloutStage,
    connectorIds: input.connectorIds ?? [],
    changelog: input.changelog,
    testEvidence: input.testEvidence ?? []
  });
}

export function importLocalSkill(input: ImportLocalSkillInput) {
  normalizeActionInput(input);
  const source = listLocalSkillSources().find(
    (entry) => entry.id === input.sourceId && entry.runtimeId === input.runtimeId && entry.tenantId === input.tenantId
  );
  if (!source) {
    throw new Error(`Unknown local skill source '${input.sourceId}'.`);
  }
  if (source.status === "stale") {
    throw new Error(`Local skill source '${input.sourceId}' is stale.`);
  }

  persistPublishedSkill({
    tenantId: input.tenantId,
    skillId: input.skillId,
    label: source.label,
    version: source.version,
    origin: "runtime-import",
    importedFromSourceId: input.sourceId,
    importedFromRuntimeId: input.runtimeId,
    schemaRef: source.schemaRef,
    riskClass: input.riskClass,
    scopes: input.scopes,
    idempotent: true,
    retryPolicy: "safe-retry",
    sandboxProfile: input.sandboxProfile,
    observabilityTags: ["runtime-bridge", input.runtimeId, source.skillKey],
    mockHarnessId: `import-local:${input.sourceId}`,
    rolloutStage: "shadow",
    connectorIds: input.connectorIds ?? [],
    changelog: input.changelog,
    testEvidence: input.testEvidence ?? []
  });

  discoverLocalSkill({
    tenantId: input.tenantId,
    actorId: input.actorId,
    runtimeId: input.runtimeId,
    sourceId: input.sourceId,
    skillKey: source.skillKey,
    label: source.label,
    version: source.version,
    schemaRef: source.schemaRef,
    status: "imported",
    importedSkillId: input.skillId
  });

  return {
    ok: true as const,
    skillId: input.skillId,
    sourceId: input.sourceId,
    status: "published" as const
  };
}

export function installSkill(input: InstallSkillInput) {
  normalizeActionInput(input);
  const state = loadAiSkillsState();
  if (!state.skills.some((skill) => skill.id === input.skillId && skill.tenantId === input.tenantId && skill.status === "published")) {
    throw new Error(`Skill '${input.skillId}' must be published before installation.`);
  }

  const assignmentId = `skill-assignment:${input.skillId}:${input.targetType}:${input.targetId}`;
  const syncedAt = new Date().toISOString();
  persistAiSkillsState((currentState) => ({
    ...currentState,
    assignments: upsertById(currentState.assignments, {
      id: assignmentId,
      tenantId: input.tenantId,
      skillId: input.skillId,
      targetType: input.targetType,
      targetId: input.targetId,
      mode: input.mode,
      syncedAt
    })
  }));

  return {
    ok: true as const,
    assignmentId,
    mode: input.mode
  };
}

export function syncSkillAssignments(input: SyncSkillAssignmentsInput) {
  normalizeActionInput(input);
  const now = new Date().toISOString();
  const nextState = persistAiSkillsState((state) => ({
    ...state,
    assignments: [
      ...state.assignments.filter((assignment) => !(assignment.skillId === input.skillId && assignment.tenantId === input.tenantId)),
      ...input.targets.map((target) => ({
        id: `skill-assignment:${input.skillId}:${target.targetType}:${target.targetId}`,
        tenantId: input.tenantId,
        skillId: input.skillId,
        targetType: target.targetType,
        targetId: target.targetId,
        mode: target.mode,
        syncedAt: now
      }))
    ]
  }));

  return {
    ok: true as const,
    skillId: input.skillId,
    assignmentCount: nextState.assignments.filter((assignment) => assignment.skillId === input.skillId).length
  };
}

export function publishAgentProfile(input: PublishAgentProfileInput) {
  normalizeActionInput(input);
  const state = loadAiSkillsState();
  const missingSkills = input.skillIds.filter((skillId) => !state.skills.some((skill) => skill.id === skillId && skill.status === "published"));
  if (missingSkills.length > 0) {
    throw new Error(`Agent profile references unpublished skills: ${missingSkills.join(", ")}`);
  }

  const now = new Date().toISOString();
  const profile: AgentProfileRecord = {
    id: input.profileId,
    tenantId: input.tenantId,
    label: input.label,
    status: "published",
    visibility: input.visibility ?? "workspace",
    skillIds: uniqueSorted(input.skillIds),
    workflowIds: uniqueSorted(input.workflowIds),
    knowledgeCollectionIds: uniqueSorted(input.knowledgeCollectionIds),
    executionMode: input.executionMode,
    hireMode: input.hireMode,
    repositoryRef: input.repositoryRef ?? null,
    ownerDepartment: input.ownerDepartment,
    maxConcurrentTasks: Math.max(1, input.maxConcurrentTasks ?? 1),
    customEnv: uniqueSorted(input.customEnv ?? []),
    customArgs: uniqueSorted(input.customArgs ?? []),
    mcpConfigRefs: uniqueSorted(input.mcpConfigRefs ?? []),
    archivedAt: input.archived ? now : null,
    createdAt: state.agentProfiles.find((entry) => entry.id === input.profileId && entry.tenantId === input.tenantId)?.createdAt ?? now,
    updatedAt: now
  };

  persistAiSkillsState((currentState) => ({
    ...currentState,
    agentProfiles: upsertById(currentState.agentProfiles, profile)
  }));

  return {
    ok: true as const,
    profileId: input.profileId,
    status: profile.status
  };
}

function persistPublishedSkill(input: {
  tenantId: string;
  skillId: string;
  label: string;
  version: string;
  origin: SkillOrigin;
  importedFromSourceId: string | null;
  importedFromRuntimeId: string | null;
  schemaRef: string;
  riskClass: SkillRiskClass;
  scopes: string[];
  idempotent: boolean;
  retryPolicy: GovernedSkill["retryPolicy"];
  sandboxProfile: GovernedSkill["sandboxProfile"];
  observabilityTags: string[];
  mockHarnessId: string;
  rolloutStage: SkillRolloutStage;
  connectorIds: string[];
  changelog: string;
  testEvidence: string[];
}) {
  const now = new Date().toISOString();
  const versionId = `skill-version:${input.skillId}:${input.version}`;

  const nextState = persistAiSkillsState((state) => {
    const skill: GovernedSkill = {
      id: input.skillId,
      tenantId: input.tenantId,
      label: input.label,
      status: "published",
      version: input.version,
      origin: input.origin,
      importedFromSourceId: input.importedFromSourceId,
      importedFromRuntimeId: input.importedFromRuntimeId,
      schemaRef: input.schemaRef,
      riskClass: input.riskClass,
      scopes: uniqueSorted(input.scopes),
      idempotent: input.idempotent,
      retryPolicy: input.retryPolicy,
      sandboxProfile: input.sandboxProfile,
      observabilityTags: uniqueSorted(input.observabilityTags),
      mockHarnessId: input.mockHarnessId,
      rolloutStage: input.rolloutStage,
      connectorIds: uniqueSorted(input.connectorIds),
      createdAt: state.skills.find((entry) => entry.id === input.skillId && entry.tenantId === input.tenantId)?.createdAt ?? now,
      updatedAt: now
    };
    const version: SkillVersionRecord = {
      id: versionId,
      tenantId: input.tenantId,
      skillId: input.skillId,
      version: input.version,
      changelog: input.changelog,
      schemaHash: hashSchema(input.schemaRef),
      testEvidence: uniqueSorted(input.testEvidence),
      publishedAt: now
    };

    return {
      ...state,
      skills: upsertById(state.skills, skill),
      skillVersions: upsertById(state.skillVersions, version)
    };
  });

  return {
    ok: true as const,
    skillId: input.skillId,
    versionId,
    status: nextState.skills.find((skill) => skill.id === input.skillId)?.status ?? "published"
  };
}

function normalizeAiSkillsState(state: AiSkillsState): AiSkillsState {
  return {
    skills: state.skills.map((skill) => ({
      ...skill,
      scopes: uniqueSorted(skill.scopes),
      observabilityTags: uniqueSorted(skill.observabilityTags),
      connectorIds: uniqueSorted(skill.connectorIds)
    })),
    skillVersions: state.skillVersions.map((version) => ({
      ...version,
      testEvidence: uniqueSorted(version.testEvidence)
    })),
    assignments: state.assignments.map((assignment) => ({
      ...assignment
    })),
    agentProfiles: state.agentProfiles.map((profile) => ({
      ...profile,
      skillIds: uniqueSorted(profile.skillIds),
      workflowIds: uniqueSorted(profile.workflowIds),
      knowledgeCollectionIds: uniqueSorted(profile.knowledgeCollectionIds),
      customEnv: uniqueSorted(profile.customEnv),
      customArgs: uniqueSorted(profile.customArgs),
      mcpConfigRefs: uniqueSorted(profile.mcpConfigRefs)
    }))
  };
}

function upsertById<T extends { id: string }>(items: T[], item: T): T[] {
  const remaining = items.filter((entry) => entry.id !== item.id);
  return [...remaining, item];
}

function summarizeCounts(values: string[]): Array<{ id: string; count: number }> {
  const counts = new Map<string, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((left, right) => left[0].localeCompare(right[0]))
    .map(([id, count]) => ({ id, count }));
}

function hashSchema(schemaRef: string): string {
  return createHash("sha256").update(schemaRef).digest("hex");
}

function uniqueSorted(values: string[]) {
  return [...new Set(values)].sort((left, right) => left.localeCompare(right));
}
