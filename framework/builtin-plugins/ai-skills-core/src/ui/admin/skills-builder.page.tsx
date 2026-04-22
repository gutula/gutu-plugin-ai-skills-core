import React from "react";

import { BuilderCanvas, BuilderHost, BuilderInspector, BuilderPalette, createBuilderPanelLayout } from "@platform/admin-builders";

import { listSkills } from "../../services/main.service";

export function SkillsBuilderPage() {
  const skills = listSkills();
  return React.createElement(BuilderHost, {
    layout: createBuilderPanelLayout({ left: "palette", center: "canvas", right: "inspector" }),
    palette: React.createElement(BuilderPalette, {
      items: skills.map((skill) => ({ id: skill.id, label: skill.label }))
    }),
    canvas: React.createElement(
      BuilderCanvas,
      { title: "Skill Builder" },
      React.createElement("p", null, "Compose governed skill schema, risk, scopes, rollout stage, and connector posture.")
    ),
    inspector: React.createElement(
      BuilderInspector,
      { title: "Policies" },
      React.createElement("p", null, "Preview idempotency, retry, sandbox, and observability rules before publication.")
    )
  });
}
