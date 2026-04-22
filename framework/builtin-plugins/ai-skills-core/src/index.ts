export { SkillResource, SkillVersionResource, SkillAssignmentResource, AgentProfileResource, aiSkillsResources } from "./resources/main.resource";
export {
  publishSkillAction,
  installSkillAction,
  importLocalSkillAction,
  syncSkillAssignmentsAction,
  publishAgentProfileAction,
  aiSkillsActions
} from "./actions/default.action";
export { aiSkillsPolicy } from "./policies/default.policy";
export {
  getAiSkillsOverview,
  listSkills,
  listSkillVersions,
  listSkillAssignments,
  listAgentProfiles,
  listImportableLocalSkills,
  publishSkill,
  importLocalSkill,
  installSkill,
  syncSkillAssignments,
  publishAgentProfile
} from "./services/main.service";
export type {
  AgentProfileRecord,
  GovernedSkill,
  SkillAssignmentRecord,
  SkillVersionRecord
} from "./services/main.service";
export { adminContributions } from "./ui/admin.contributions";
export { uiSurface } from "./ui/surfaces";
export { default as manifest } from "../package";
