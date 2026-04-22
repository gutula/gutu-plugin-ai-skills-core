import { defineUiSurface } from "@platform/ui-shell";

import { AiSkillsAdminPage } from "./admin/main.page";

export const uiSurface = defineUiSurface({
  embeddedPages: [
    {
      shell: "admin",
      route: "/admin/ai/skills",
      component: AiSkillsAdminPage,
      permission: "ai.skills.read"
    }
  ],
  widgets: []
});
