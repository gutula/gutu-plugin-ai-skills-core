import { describe, expect, it } from "bun:test";

import { adminContributions } from "../../src/ui/admin.contributions";

describe("ai-skills admin contributions", () => {
  it("registers registry and builder routes", () => {
    expect(adminContributions.workspaces[0]?.id).toBe("skills");
    expect(adminContributions.pages[0]?.route).toBe("/admin/ai/skills");
    expect(adminContributions.builders[0]?.route).toBe("/admin/tools/skill-builder");
    expect(adminContributions.builders[1]?.route).toBe("/admin/tools/agent-builder");
  });
});
