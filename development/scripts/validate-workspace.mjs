import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const recruiterWorkspace = "recruiter-workspace";

const requiredFiles = [
  "AGENTS.md",
  "README.md",
  "development/README.md",
  "development/scripts/validate-workspace.mjs",
  `${recruiterWorkspace}/README.md`,
  `${recruiterWorkspace}/START_HERE.md`,
  `${recruiterWorkspace}/docs/privacy.md`,
  `${recruiterWorkspace}/docs/codex-workflow.md`,
  `${recruiterWorkspace}/docs/setup-mac.md`,
  `${recruiterWorkspace}/docs/plan-workflow.md`,
  `${recruiterWorkspace}/docs/outlook-integration.md`,
  `${recruiterWorkspace}/docs/teams-integration.md`,
  `${recruiterWorkspace}/docs/bullhorn-integration.md`,
  `${recruiterWorkspace}/docs/linkedin-integration.md`,
  `${recruiterWorkspace}/docs/sourcewhale-integration.md`,
  `${recruiterWorkspace}/docs/google-drive-integration.md`,
  `${recruiterWorkspace}/agents/account-manager-assistant.md`,
  `${recruiterWorkspace}/agents/teams-assistant.md`,
  `${recruiterWorkspace}/agents/linkedin-assistant.md`,
  `${recruiterWorkspace}/agents/sourcewhale-assistant.md`,
  `${recruiterWorkspace}/agents/google-drive-assistant.md`,
  `${recruiterWorkspace}/templates/account-follow-up-plan.md`,
  `${recruiterWorkspace}/templates/account-meeting-prep.md`,
  `${recruiterWorkspace}/templates/client-account-note.md`,
  `${recruiterWorkspace}/templates/plan.md`,
  `${recruiterWorkspace}/templates/candidate-note.md`,
  `${recruiterWorkspace}/templates/follow-up-plan.md`,
  `${recruiterWorkspace}/templates/intake-notes.md`,
  `${recruiterWorkspace}/templates/outlook-email-draft.md`,
  `${recruiterWorkspace}/templates/outlook-calendar-event.md`,
  `${recruiterWorkspace}/templates/teams-message-draft.md`,
  `${recruiterWorkspace}/templates/teams-meeting-prep.md`,
  `${recruiterWorkspace}/templates/teams-collaboration-note.md`,
  `${recruiterWorkspace}/templates/bullhorn-candidate-note.md`,
  `${recruiterWorkspace}/templates/bullhorn-record-update.md`,
  `${recruiterWorkspace}/templates/linkedin-outreach-draft.md`,
  `${recruiterWorkspace}/templates/linkedin-profile-note.md`,
  `${recruiterWorkspace}/templates/linkedin-sourcing-search.md`,
  `${recruiterWorkspace}/templates/linkedin-sync-update.md`,
  `${recruiterWorkspace}/templates/sourcewhale-campaign-plan.md`,
  `${recruiterWorkspace}/templates/sourcewhale-candidate-note.md`,
  `${recruiterWorkspace}/templates/sourcewhale-follow-up-review.md`,
  `${recruiterWorkspace}/templates/sourcewhale-outreach-draft.md`,
  `${recruiterWorkspace}/templates/sourcewhale-sync-update.md`,
  `${recruiterWorkspace}/templates/google-drive-folder-plan.md`,
  `${recruiterWorkspace}/templates/google-drive-file-summary.md`,
  `${recruiterWorkspace}/templates/google-drive-handoff.md`,
  `${recruiterWorkspace}/templates/google-drive-share-update.md`,
  `${recruiterWorkspace}/templates/to-do-handoff.md`,
  `${recruiterWorkspace}/to-dos/outlook-final-setup.md`,
  `${recruiterWorkspace}/to-dos/teams-final-setup.md`,
  `${recruiterWorkspace}/to-dos/bullhorn-final-setup.md`,
  `${recruiterWorkspace}/to-dos/linkedin-final-setup.md`,
  `${recruiterWorkspace}/to-dos/sourcewhale-final-setup.md`,
  `${recruiterWorkspace}/to-dos/google-drive-final-setup.md`
];

const requiredDirectories = [
  "development",
  "development/scripts",
  recruiterWorkspace,
  `${recruiterWorkspace}/agents`,
  `${recruiterWorkspace}/docs`,
  `${recruiterWorkspace}/templates`,
  `${recruiterWorkspace}/to-dos`,
  `${recruiterWorkspace}/plans/active`,
  `${recruiterWorkspace}/plans/completed`
];

const forbiddenFiles = [
  "START_HERE.md",
  "index.html",
  "vite.config.ts",
  "tsconfig.json",
  "tsconfig.app.json",
  "tsconfig.node.json",
  "vitest.setup.ts",
  "eslint.config.js"
];

const forbiddenDirectories = ["agents", "docs", "plans", "scripts", "templates"];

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
const expectedHandoffTemplateSections = [
  "## Why This Exists",
  "## To-Dos",
  "## What Codex Already Did",
  "## What The Account Manager Needs To Decide",
  "## When This Is Done"
];
const privacyTerms = ["protected characteristics", "compensation history", "candidate data"];
const accountManagerPositioningTerms = [
  "account manager",
  "recruiting work",
  "client",
  "candidate data"
];
const tddTerms = ["test-driven development", "failing test", "npm run check"];
const chatGptReadablePlanTerms = [
  "chatgpt app",
  "standalone markdown",
  "plain-english request summary"
];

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

for (const directoryPath of forbiddenDirectories) {
  try {
    await readdir(path.join(root, directoryPath));
    failures.push(`Old top-level workspace directory should not exist: ${directoryPath}`);
  } catch {
    // Expected.
  }
}

const agentsDir = path.join(root, recruiterWorkspace, "agents");
const agentFiles = (await readdir(agentsDir)).filter((fileName) => fileName.endsWith(".md"));

if (agentFiles.length < 7) {
  failures.push("Expected at least 7 workspace agent files.");
}

for (const fileName of agentFiles) {
  const filePath = `${recruiterWorkspace}/agents/${fileName}`;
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
for (const term of accountManagerPositioningTerms) {
  if (!guardrails.toLowerCase().includes(term)) {
    failures.push(`AGENTS.md should mention account-manager positioning term "${term}".`);
  }
}

for (const term of privacyTerms) {
  if (!guardrails.toLowerCase().includes(term)) {
    failures.push(`AGENTS.md should mention "${term}".`);
  }
}

const rootReadme = await readWorkspaceFile("README.md");
for (const term of ["account manager", "recruiting work", "client follow-ups"]) {
  if (!rootReadme.toLowerCase().includes(term)) {
    failures.push(`README.md should mention account-manager positioning term "${term}".`);
  }
}

for (const term of tddTerms) {
  if (!guardrails.toLowerCase().includes(term)) {
    failures.push(`AGENTS.md should mention "${term}".`);
  }
}

const planTemplate = await readWorkspaceFile(`${recruiterWorkspace}/templates/plan.md`);
for (const section of expectedPlanTemplateSections) {
  if (!planTemplate.includes(section)) {
    failures.push(`${recruiterWorkspace}/templates/plan.md is missing ${section}.`);
  }
}

for (const phrase of ["## Test-First Check", "Expected failing or missing check:"]) {
  if (!planTemplate.includes(phrase)) {
    failures.push(`${recruiterWorkspace}/templates/plan.md is missing ${phrase}.`);
  }
}

for (const phrase of chatGptReadablePlanTerms) {
  if (!planTemplate.toLowerCase().includes(phrase)) {
    failures.push(`${recruiterWorkspace}/templates/plan.md should mention "${phrase}".`);
  }
}

const planWorkflow = await readWorkspaceFile(`${recruiterWorkspace}/docs/plan-workflow.md`);
for (const phrase of [
  "new feature",
  "existing tooling",
  "routine requests",
  "automatic draft plans",
  "plans/active",
  "plans/completed",
  "best agent",
  "to-dos",
  "handoff",
  "review and commit"
]) {
  if (!planWorkflow.toLowerCase().includes(phrase)) {
    failures.push(`docs/plan-workflow.md should mention "${phrase}".`);
  }
}

for (const phrase of ["test-driven development", "failing or missing check", "npm run check"]) {
  if (!planWorkflow.toLowerCase().includes(phrase)) {
    failures.push(`docs/plan-workflow.md should mention "${phrase}".`);
  }
}

for (const phrase of chatGptReadablePlanTerms) {
  if (!planWorkflow.toLowerCase().includes(phrase)) {
    failures.push(`docs/plan-workflow.md should mention "${phrase}".`);
  }
}

const handoffTemplate = await readWorkspaceFile(`${recruiterWorkspace}/templates/to-do-handoff.md`);
for (const section of expectedHandoffTemplateSections) {
  if (!handoffTemplate.includes(section)) {
    failures.push(`${recruiterWorkspace}/templates/to-do-handoff.md is missing ${section}.`);
  }
}

const outlookGuide = await readWorkspaceFile(`${recruiterWorkspace}/docs/outlook-integration.md`);
for (const phrase of ["microsoft graph", "delegated", "mail.send", "review before sending"]) {
  if (!outlookGuide.toLowerCase().includes(phrase)) {
    failures.push(`docs/outlook-integration.md should mention "${phrase}".`);
  }
}

const outlookTodos = await readWorkspaceFile(`${recruiterWorkspace}/to-dos/outlook-final-setup.md`);
for (const phrase of ["microsoft graph app", "codex", "do not store client secrets"]) {
  if (!outlookTodos.toLowerCase().includes(phrase)) {
    failures.push(`to-dos/outlook-final-setup.md should mention "${phrase}".`);
  }
}

const teamsGuide = await readWorkspaceFile(`${recruiterWorkspace}/docs/teams-integration.md`);
for (const phrase of [
  "microsoft graph",
  "delegated",
  "online meetings",
  "chatmessage.send",
  "channelmessage.send",
  "review before sending"
]) {
  if (!teamsGuide.toLowerCase().includes(phrase)) {
    failures.push(`docs/teams-integration.md should mention "${phrase}".`);
  }
}

const teamsTodos = await readWorkspaceFile(`${recruiterWorkspace}/to-dos/teams-final-setup.md`);
for (const phrase of [
  "microsoft graph app",
  "do not store client secrets",
  "onlinemeetings.readwrite",
  "chatmessage.send",
  "channelmessage.send"
]) {
  if (!teamsTodos.toLowerCase().includes(phrase)) {
    failures.push(`to-dos/teams-final-setup.md should mention "${phrase}".`);
  }
}

const bullhornGuide = await readWorkspaceFile(`${recruiterWorkspace}/docs/bullhorn-integration.md`);
for (const phrase of ["oauth 2.0", "bhresttoken", "review before", "bullhorn rest api"]) {
  if (!bullhornGuide.toLowerCase().includes(phrase)) {
    failures.push(`docs/bullhorn-integration.md should mention "${phrase}".`);
  }
}

const bullhornTodos = await readWorkspaceFile(
  `${recruiterWorkspace}/to-dos/bullhorn-final-setup.md`
);
for (const phrase of ["bullhorn rest api", "do not store client secrets", "bhresttoken"]) {
  if (!bullhornTodos.toLowerCase().includes(phrase)) {
    failures.push(`to-dos/bullhorn-final-setup.md should mention "${phrase}".`);
  }
}

const linkedinGuide = await readWorkspaceFile(`${recruiterWorkspace}/docs/linkedin-integration.md`);
for (const phrase of [
  "oauth 2.0",
  "openid connect",
  "recruiter system connect",
  "review-first",
  "should not scrape"
]) {
  if (!linkedinGuide.toLowerCase().includes(phrase)) {
    failures.push(`docs/linkedin-integration.md should mention "${phrase}".`);
  }
}

const linkedinTodos = await readWorkspaceFile(
  `${recruiterWorkspace}/to-dos/linkedin-final-setup.md`
);
for (const phrase of [
  "linkedin talent solutions",
  "do not store client secrets",
  "openid connect"
]) {
  if (!linkedinTodos.toLowerCase().includes(phrase)) {
    failures.push(`to-dos/linkedin-final-setup.md should mention "${phrase}".`);
  }
}

const sourcewhaleGuide = await readWorkspaceFile(
  `${recruiterWorkspace}/docs/sourcewhale-integration.md`
);
for (const phrase of [
  "review-first",
  "api keys",
  "sandbox",
  "should not scrape",
  "sourcewhale product experience"
]) {
  if (!sourcewhaleGuide.toLowerCase().includes(phrase)) {
    failures.push(`docs/sourcewhale-integration.md should mention "${phrase}".`);
  }
}

const sourcewhaleTodos = await readWorkspaceFile(
  `${recruiterWorkspace}/to-dos/sourcewhale-final-setup.md`
);
for (const phrase of [
  "sourcewhale admin access",
  "do not store client secrets",
  "sandbox",
  "api keys"
]) {
  if (!sourcewhaleTodos.toLowerCase().includes(phrase)) {
    failures.push(`to-dos/sourcewhale-final-setup.md should mention "${phrase}".`);
  }
}

const googleDriveGuide = await readWorkspaceFile(
  `${recruiterWorkspace}/docs/google-drive-integration.md`
);
for (const phrase of [
  "review-first",
  "oauth 2.0",
  "least-privilege scopes",
  "should not make files public",
  "permissions"
]) {
  if (!googleDriveGuide.toLowerCase().includes(phrase)) {
    failures.push(`docs/google-drive-integration.md should mention "${phrase}".`);
  }
}

const googleDriveTodos = await readWorkspaceFile(
  `${recruiterWorkspace}/to-dos/google-drive-final-setup.md`
);
for (const phrase of [
  "google cloud project",
  "do not store client secrets",
  "oauth consent",
  "folder structure"
]) {
  if (!googleDriveTodos.toLowerCase().includes(phrase)) {
    failures.push(`to-dos/google-drive-final-setup.md should mention "${phrase}".`);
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
