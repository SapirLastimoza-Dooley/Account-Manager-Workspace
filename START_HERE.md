# Start Here

This project is a Codex workspace for keeping recruiting work organized. You do not need to
know how to code to use it.

## One-Time Setup

1. Install VS Code.
2. Install Codex in VS Code.
3. Install Node.js 20 or newer.
4. Open this folder in VS Code.
5. Open the VS Code terminal.
6. Run:

```bash
npm install
```

## How To Use It

Open Codex and ask for help in plain English. Useful first requests:

- "Use the outreach writer agent to draft a message."
- "Use the screen prep agent to make questions for this candidate summary."
- "Turn these notes into a follow-up plan."
- "Check the workspace and tell me if anything is broken."

The reusable agents live in `agents/`. Templates live in `templates/`. Privacy rules live in
`docs/privacy.md`.

## Before Asking Codex To Change The App

Use plain English. Good requests look like:

- "Add a place to track candidates I need to follow up with this week."
- "Make the candidate cards easier to scan."
- "Add a reusable prompt for writing a hiring manager summary."
- "Run the checks and tell me if anything is broken."

Avoid pasting full resumes, private email threads, compensation history, phone numbers, or
anything the candidate did not expect to be shared with an AI tool.

## Safe Commands

These commands are safe to run any time:

```bash
npm run test
npm run check
```

If something looks scary, stop and ask Codex: "Explain what this means before doing anything."

## When You Are Done

There is no app server to stop. Close VS Code when you are finished.
