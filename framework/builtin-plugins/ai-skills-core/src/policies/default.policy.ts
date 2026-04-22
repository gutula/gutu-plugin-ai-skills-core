import { definePolicy } from "@platform/permissions";

export const aiSkillsPolicy = definePolicy({
  id: "ai-skills-core.default",
  rules: [
    {
      permission: "ai.skills.read",
      allowIf: ["role:admin", "role:operator", "role:support"]
    },
    {
      permission: "ai.skills.publish",
      allowIf: ["role:admin", "role:operator"],
      requireReason: true,
      audit: true
    },
    {
      permission: "ai.skills.install",
      allowIf: ["role:admin", "role:operator"],
      requireReason: true,
      audit: true
    },
    {
      permission: "ai.skills.import-local",
      allowIf: ["role:admin", "role:operator"],
      requireReason: true,
      audit: true
    },
    {
      permission: "ai.skill-assignments.read",
      allowIf: ["role:admin", "role:operator", "role:support"]
    },
    {
      permission: "ai.skill-assignments.sync",
      allowIf: ["role:admin", "role:operator"],
      requireReason: true,
      audit: true
    },
    {
      permission: "ai.agent-profiles.read",
      allowIf: ["role:admin", "role:operator", "role:support"]
    },
    {
      permission: "ai.agent-profiles.publish",
      allowIf: ["role:admin", "role:operator"],
      requireReason: true,
      audit: true
    },
    {
      permission: "ai.skills.builders.use",
      allowIf: ["role:admin", "role:operator"]
    }
  ]
});
