import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const aiSkills = pgTable("ai_skills", {
  id: text("id").primaryKey(),
  tenantId: text("tenant_id").notNull(),
  label: text("label").notNull(),
  status: text("status").notNull(),
  origin: text("origin").notNull(),
  schemaRef: text("schema_ref").notNull(),
  riskClass: text("risk_class").notNull(),
  scopeCount: integer("scope_count").notNull(),
  connectorCount: integer("connector_count").notNull(),
  rolloutStage: text("rollout_stage").notNull(),
  sandboxProfile: text("sandbox_profile").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export const aiSkillVersions = pgTable("ai_skill_versions", {
  id: text("id").primaryKey(),
  tenantId: text("tenant_id").notNull(),
  skillId: text("skill_id").notNull(),
  version: text("version").notNull(),
  schemaHash: text("schema_hash").notNull(),
  changelog: text("changelog").notNull(),
  publishedAt: timestamp("published_at").notNull().defaultNow()
});

export const aiSkillAssignments = pgTable("ai_skill_assignments", {
  id: text("id").primaryKey(),
  tenantId: text("tenant_id").notNull(),
  skillId: text("skill_id").notNull(),
  targetType: text("target_type").notNull(),
  targetId: text("target_id").notNull(),
  mode: text("mode").notNull(),
  syncedAt: timestamp("synced_at").notNull().defaultNow()
});

export const aiAgentProfiles = pgTable("ai_agent_profiles", {
  id: text("id").primaryKey(),
  tenantId: text("tenant_id").notNull(),
  label: text("label").notNull(),
  status: text("status").notNull(),
  visibility: text("visibility").notNull(),
  executionMode: text("execution_mode").notNull(),
  hireMode: text("hire_mode").notNull(),
  repositoryRef: text("repository_ref"),
  ownerDepartment: text("owner_department").notNull(),
  skillCount: integer("skill_count").notNull(),
  workflowCount: integer("workflow_count").notNull(),
  maxConcurrentTasks: integer("max_concurrent_tasks").notNull(),
  customEnvCount: integer("custom_env_count").notNull(),
  customArgCount: integer("custom_arg_count").notNull(),
  mcpConfigCount: integer("mcp_config_count").notNull(),
  archivedAt: timestamp("archived_at"),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});
