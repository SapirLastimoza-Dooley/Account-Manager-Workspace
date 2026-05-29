import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const requiredFiles = [
  "AGENTS.md",
  "START_HERE.md",
  "README.md",
  "docs/privacy.md",
  "docs/codex-workflow.md",
  "docs/setup-mac.md",
  "docs/plan-workflow.md",
  "templates/plan.md",
  "templates/candidate-note.md",
  "templates/follow-up-plan.md",
  "templates/intake-notes.md"
];

const requiredDirectories = ["agents", "docs", "templates", "plans/active", "plans/completed"];

const forbiddenFiles = [
  "index.html",
  "vite.config.ts",
  "tsconfig.json",
  "tsconfig.app.json",
  "tsconfig.node.json",
  "vitest.setup.ts",
  "eslint.config.js"
];

const expectedAgentSections = ["# ", "## Prompt", "## Best Input"];
const expectedPlanTemplateSections = [
  "Status: Draft",
  "Selected Agent:",
  "## Goal",
  "## Privacy Check",
  "## Proposed Steps",
  "## Completion Checklist",
  "## Final Summary For Reviewer"
];
const privacyTerms = ["protected characteristics", "compensation history", "candidate data"];

const failures = [];

async function readWorkspaceFile(filePath) {
  return readFile(path.join(root, filePath), "utf8");
}

for (const filePath of requiredFiles) {
  try {
    await readWorkspaceFile(filePath);
  } catch {
    failures.push(`Missing required file: ${filePath}`);
  }
}

for (const directoryPath of requiredDirectories) {
  try {
    await readdir(path.join(root, directoryPath));
  } catch {
    failures.push(`Missing required directory: ${directoryPath}`);
  }
}

for (const filePath of forbiddenFiles) {
  try {
    await readWorkspaceFile(filePath);
    failures.push(`Web app file should not exist in Codex-first workspace: ${filePath}`);
  } catch {
    // Expected.
  }
}

const agentsDir = path.join(root, "agents");
const agentFiles = (await readdir(agentsDir)).filter((fileName) => fileName.endsWith(".md"));

if (agentFiles.length < 6) {
  failures.push("Expected at least 6 recruiting agent files.");
}

for (const fileName of agentFiles) {
  const filePath = `agents/${fileName}`;
  const content = await readWorkspaceFile(filePath);

  for (const section of expectedAgentSections) {
    if (!content.includes(section)) {
      failures.push(`${filePath} is missing ${section}.`);
    }
  }

  if (!content.toLowerCase().includes("do not")) {
    failures.push(`${filePath} should include at least one clear safety boundary.`);
  }
}

const guardrails = await readWorkspaceFile("AGENTS.md");
for (const term of privacyTerms) {
  if (!guardrails.toLowerCase().includes(term)) {
    failures.push(`AGENTS.md should mention "${term}".`);
  }
}

const planTemplate = await readWorkspaceFile("templates/plan.md");
for (const section of expectedPlanTemplateSections) {
  if (!planTemplate.includes(section)) {
    failures.push(`templates/plan.md is missing ${section}.`);
  }
}

const planWorkflow = await readWorkspaceFile("docs/plan-workflow.md");
for (const phrase of ["plans/active", "plans/completed", "best agent", "review and commit"]) {
  if (!planWorkflow.toLowerCase().includes(phrase)) {
    failures.push(`docs/plan-workflow.md should mention "${phrase}".`);
  }
}

if (failures.length > 0) {
  console.error("Workspace validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`Workspace validation passed for ${agentFiles.length} agents.`);
