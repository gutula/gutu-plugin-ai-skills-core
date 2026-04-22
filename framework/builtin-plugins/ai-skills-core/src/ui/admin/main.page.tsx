import React from "react";

import { getAiSkillsOverview, listAgentProfiles, listSkills } from "../../services/main.service";

export function AiSkillsAdminPage() {
  const overview = getAiSkillsOverview();
  const skills = listSkills().slice(0, 4);
  const profiles = listAgentProfiles().slice(0, 3);

  return React.createElement(
    "section",
    { className: "gutu-admin-page" },
    React.createElement("h1", null, "AI Skills Registry"),
    React.createElement(
      "p",
      null,
      `${overview.totals.skills} skills, ${overview.totals.importedLocalSkills} imported local skills, ${overview.totals.agentProfiles} agent profiles.`
    ),
    React.createElement(
      "ul",
      null,
      ...skills.map((skill) =>
        React.createElement(
          "li",
          { key: skill.id },
          `${skill.label} - ${skill.origin} - ${skill.riskClass} risk - ${skill.rolloutStage}`
        )
      )
    ),
    React.createElement(
      "div",
      null,
      React.createElement("h2", null, "Published Profiles"),
      React.createElement(
        "ul",
        null,
        ...profiles.map((profile) =>
          React.createElement("li", { key: profile.id }, `${profile.label} - ${profile.visibility} - ${profile.executionMode}`)
        )
      )
    )
  );
}
