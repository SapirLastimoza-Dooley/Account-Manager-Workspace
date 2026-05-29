# Client Relationship and Recruiting Workspace

This is a Codex-first workspace for helping an account manager organize client relationships, draft
communications, manage client follow-ups, and handle recruiting work without needing to code.

## Where To Start

- `recruiter-workspace/` is the friendly working area for account management and recruiting
  workflows.
- `development/` is the maintenance area for validation scripts and repo tooling.

If you are the account manager, start here:

- [recruiter-workspace/START_HERE.md](recruiter-workspace/START_HERE.md)

## Why This Shape

- The primary interface is Codex inside VS Code.
- The repo stores guardrails, reusable account-management and recruiting agents, workflow docs, and
  templates.
- There is no web app to run or maintain.
- Lightweight tests check that the workspace stays complete and safe to use.

## Getting Started

Install Node.js 20 or newer, then run this once:

```bash
npm install
```

Most daily work should happen by asking Codex to use the files in `recruiter-workspace/`.

The main workflow is plan-first:

1. Ask Codex to create a plan.
2. Codex chooses the best agent and writes a new plan in `recruiter-workspace/plans/active/`.
3. Review or edit the plan.
4. Ask Codex to implement the approved plan.
5. When finished, Codex moves the plan to `recruiter-workspace/plans/completed/`.

Outlook setup notes and the final handoff checklist live in:

- [recruiter-workspace/docs/outlook-integration.md](recruiter-workspace/docs/outlook-integration.md)
- [recruiter-workspace/to-dos/outlook-final-setup.md](recruiter-workspace/to-dos/outlook-final-setup.md)

Microsoft Teams setup notes and the final handoff checklist live in:

- [recruiter-workspace/docs/teams-integration.md](recruiter-workspace/docs/teams-integration.md)
- [recruiter-workspace/to-dos/teams-final-setup.md](recruiter-workspace/to-dos/teams-final-setup.md)

Bullhorn setup notes and the final handoff checklist live in:

- [recruiter-workspace/docs/bullhorn-integration.md](recruiter-workspace/docs/bullhorn-integration.md)
- [recruiter-workspace/to-dos/bullhorn-final-setup.md](recruiter-workspace/to-dos/bullhorn-final-setup.md)

LinkedIn setup notes and the final handoff checklist live in:

- [recruiter-workspace/docs/linkedin-integration.md](recruiter-workspace/docs/linkedin-integration.md)
- [recruiter-workspace/to-dos/linkedin-final-setup.md](recruiter-workspace/to-dos/linkedin-final-setup.md)

SourceWhale setup notes and the final handoff checklist live in:

- [recruiter-workspace/docs/sourcewhale-integration.md](recruiter-workspace/docs/sourcewhale-integration.md)
- [recruiter-workspace/to-dos/sourcewhale-final-setup.md](recruiter-workspace/to-dos/sourcewhale-final-setup.md)

Google Drive setup notes and the final handoff checklist live in:

- [recruiter-workspace/docs/google-drive-integration.md](recruiter-workspace/docs/google-drive-integration.md)
- [recruiter-workspace/to-dos/google-drive-final-setup.md](recruiter-workspace/to-dos/google-drive-final-setup.md)

## Useful Commands

```bash
npm run test
npm run check
npm run format
```

## Project Structure

```text
recruiter-workspace/  Account-management and recruiting agents, docs, templates, and plans
development/          Validation scripts and maintenance notes
```

## Pre-Commit Hooks

Husky runs `npm run precommit` before commits. That command uses lint-staged to lint and
format staged files.

## Codex Guardrails

Future Codex sessions should follow [AGENTS.md](AGENTS.md). It explains the product goal,
privacy expectations, testing requirements, and how to work with a non-coder user.
