# Victoria Recruiting Workspace

This is a Codex-first workspace for helping a tech recruiter organize candidates, draft
communications, prepare screens, and manage follow-ups without needing to code.

## Why This Shape

- The primary interface is Codex inside VS Code.
- The repo stores guardrails, reusable recruiting agents, workflow docs, and templates.
- There is no web app to run or maintain.
- Lightweight tests check that the workspace stays complete and safe to use.

## Getting Started

If you are opening this project for the first time, start here:

- [START_HERE.md](START_HERE.md)

Install Node.js 20 or newer, then run this once:

```bash
npm install
```

Most daily work should happen by asking Codex to use the files in `agents/`, `docs/`, and
`templates/`.

## Useful Commands

```bash
npm run test
npm run check
npm run format
```

## Project Structure

```text
agents/       Reusable Codex recruiting agents
docs/         Plain-English operating guides and guardrails
templates/    Copyable templates for recurring recruiting work
scripts/      Workspace validation checks
```

## Pre-Commit Hooks

Husky runs `npm run precommit` before commits. That command uses lint-staged to lint and
format staged files.

## Codex Guardrails

Future Codex sessions should follow [AGENTS.md](AGENTS.md). It explains the product goal,
privacy expectations, testing requirements, and how to work with a non-coder user.
