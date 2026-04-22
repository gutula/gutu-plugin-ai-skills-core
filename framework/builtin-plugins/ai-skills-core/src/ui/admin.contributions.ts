import {
  defineAdminNav,
  defineBuilder,
  defineCommand,
  definePage,
  defineWorkspace,
  type AdminContributionRegistry
} from "@platform/admin-contracts";

import { AgentBuilderPage } from "./admin/agent-builder.page";
import { AiSkillsAdminPage } from "./admin/main.page";
import { SkillsBuilderPage } from "./admin/skills-builder.page";

export const adminContributions: Pick<AdminContributionRegistry, "workspaces" | "nav" | "pages" | "builders" | "commands"> = {
  workspaces: [
    defineWorkspace({
      id: "skills",
      label: "Skills",
      icon: "sparkles",
      description: "Governed skill, assignment, and agent profile registry.",
      permission: "ai.skills.read",
      homePath: "/admin/ai/skills",
      quickActions: ["ai.skills.open.registry", "ai.skills.open.builder", "ai.skills.open.agent-builder"]
    })
  ],
  nav: [
    defineAdminNav({
      workspace: "skills",
      group: "registry",
      items: [
        {
          id: "skills.registry",
          label: "Skills Registry",
          icon: "library-big",
          to: "/admin/ai/skills",
          permission: "ai.skills.read"
        }
      ]
    }),
    defineAdminNav({
      workspace: "tools",
      group: "builders",
      items: [
        {
          id: "tools.skill-builder",
          label: "Skill Builder",
          icon: "wand-sparkles",
          to: "/admin/tools/skill-builder",
          permission: "ai.skills.builders.use"
        },
        {
          id: "tools.agent-builder",
          label: "Agent Builder",
          icon: "bot",
          to: "/admin/tools/agent-builder",
          permission: "ai.skills.builders.use"
        }
      ]
    })
  ],
  pages: [
    definePage({
      id: "ai.skills.page",
      kind: "dashboard",
      route: "/admin/ai/skills",
      label: "AI Skills Registry",
      workspace: "skills",
      group: "registry",
      permission: "ai.skills.read",
      component: AiSkillsAdminPage
    }),
    definePage({
      id: "ai.skills.builder.page",
      kind: "builder",
      route: "/admin/tools/skill-builder",
      label: "Skill Builder",
      workspace: "tools",
      group: "builders",
      permission: "ai.skills.builders.use",
      component: SkillsBuilderPage,
      builderId: "skill-builder"
    }),
    definePage({
      id: "ai.agent.builder.page",
      kind: "builder",
      route: "/admin/tools/agent-builder",
      label: "Agent Builder",
      workspace: "tools",
      group: "builders",
      permission: "ai.skills.builders.use",
      component: AgentBuilderPage,
      builderId: "agent-builder"
    })
  ],
  builders: [
    defineBuilder({
      id: "skill-builder",
      label: "Skill Builder",
      host: "admin",
      route: "/admin/tools/skill-builder",
      permission: "ai.skills.builders.use",
      mode: "embedded"
    }),
    defineBuilder({
      id: "agent-builder",
      label: "Agent Builder",
      host: "admin",
      route: "/admin/tools/agent-builder",
      permission: "ai.skills.builders.use",
      mode: "embedded"
    })
  ],
  commands: [
    defineCommand({
      id: "ai.skills.open.registry",
      label: "Open AI Skills Registry",
      permission: "ai.skills.read",
      href: "/admin/ai/skills",
      keywords: ["skills", "agents", "registry"]
    }),
    defineCommand({
      id: "ai.skills.open.builder",
      label: "Open Skill Builder",
      permission: "ai.skills.builders.use",
      href: "/admin/tools/skill-builder",
      keywords: ["skills", "builder", "schema"]
    }),
    defineCommand({
      id: "ai.skills.open.agent-builder",
      label: "Open Agent Builder",
      permission: "ai.skills.builders.use",
      href: "/admin/tools/agent-builder",
      keywords: ["agent", "builder", "hire"]
    })
  ]
};
