import React from "react";

import { BuilderCanvas, BuilderHost, BuilderInspector, BuilderPalette, createBuilderPanelLayout } from "@platform/admin-builders";

import { listAgentProfiles } from "../../services/main.service";

export function AgentBuilderPage() {
  const profiles = listAgentProfiles();
  return React.createElement(BuilderHost, {
    layout: createBuilderPanelLayout({ left: "palette", center: "canvas", right: "inspector" }),
    palette: React.createElement(BuilderPalette, {
      items: profiles.map((profile) => ({ id: profile.id, label: profile.label }))
    }),
    canvas: React.createElement(
      BuilderCanvas,
      { title: "Agent Profile Builder" },
      React.createElement("p", null, "Hire reusable governed agents from skill bundles, workflow templates, and knowledge collections.")
    ),
    inspector: React.createElement(
      BuilderInspector,
      { title: "Execution Posture" },
      React.createElement("p", null, "Pin execution mode, hire mode, repository source, and department ownership.")
    )
  });
}
