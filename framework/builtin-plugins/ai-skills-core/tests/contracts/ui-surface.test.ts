import { describe, expect, it } from "bun:test";

import { uiSurface } from "../../src/ui/surfaces";

describe("ai-skills ui surface", () => {
  it("mounts the admin registry page", () => {
    expect(uiSurface.embeddedPages[0]?.route).toBe("/admin/ai/skills");
  });
});
