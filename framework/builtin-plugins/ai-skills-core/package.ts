import { definePackage } from "@platform/kernel";

export default definePackage({
  id: "ai-skills-core",
  kind: "plugin",
  version: "0.1.0",
  displayName: "AI Skills Core",
  defaultCategory: {
    id: "ai_automation",
    label: "AI & Automation",
    subcategoryId: "skills_profiles",
    subcategoryLabel: "Skills & Profiles"
  },
  description: "Typed governed skills, skill assignments, and agent profile publishing for the governed AI platform.",
  extends: [],
  dependsOn: [
    "auth-core",
    "org-tenant-core",
    "role-policy-core",
    "audit-core",
    "runtime-bridge-core"
  ],
  optionalWith: [],
  conflictsWith: [],
  providesCapabilities: ["ai.skills", "ai.skill-assignments", "ai.agent-profiles"],
  requestedCapabilities: [
    "ui.register.admin",
    "api.rest.mount",
    "data.write.ai"
  ],
  ownsData: ["ai.skills", "ai.skill-versions", "ai.skill-assignments", "ai.agent-profiles"],
  extendsData: [],
  slotClaims: [],
  trustTier: "first-party",
  reviewTier: "R1",
  isolationProfile: "same-process-trusted",
  compatibility: {
    framework: "^0.1.0",
    runtime: "bun>=1.3.12",
    db: ["postgres", "sqlite"]
  }
});
