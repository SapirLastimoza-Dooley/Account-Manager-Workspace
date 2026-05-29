# Victoria Recruiting Workspace

A small, friendly workspace for helping a tech recruiter organize candidates, outreach,
follow-ups, and reusable recruiting prompts.

## Why This Shape

- Runs on Windows and macOS through Node.js and a browser.
- Starts as a local app, so there is no account setup or hosting decision yet.
- Uses TypeScript, tests, linting, formatting, and pre-commit checks from day one.

## Getting Started

If you are opening this project for the first time, start here:

- [START_HERE.md](START_HERE.md)

Install Node.js 20 or newer, then run:

```bash
npm install
npm run dev
```

Open the local URL Vite prints in the terminal.

## Useful Commands

```bash
npm run dev
npm run test
npm run lint
npm run check
npm run build
npm run format
```

## Project Structure

```text
src/
  app/            App shell and page composition
  components/     Reusable UI components
  data/           Starter data and prompt templates
  features/       Recruiting-specific logic
  styles/         Global styles
  test/           Test helpers
```

## Pre-Commit Hooks

Husky runs `npm run precommit` before commits. That command uses lint-staged to lint and
format staged files.

## Codex Guardrails

Future Codex sessions should follow [AGENTS.md](AGENTS.md). It explains the product goal,
privacy expectations, testing requirements, and how to work with a non-coder user.
