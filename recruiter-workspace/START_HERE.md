# Start Here

This project is a Codex workspace for keeping account management and recruiting work organized.
You do not need to know how to code to use it.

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

- "Create a plan for drafting candidate outreach."
- "Create a plan for preparing a client follow-up."
- "Create a plan for organizing these account notes."
- "Create a plan for preparing a candidate screen."
- "Create a plan for organizing these candidate notes."
- "Check the workspace and tell me if anything is broken."

The reusable agents live in `agents/`. Templates live in `templates/`. Privacy rules live in
`docs/privacy.md`. The `development/` folder is for maintenance and can usually be ignored.

Outlook setup tasks live in `to-dos/outlook-final-setup.md`.

Microsoft Teams setup tasks live in `to-dos/teams-final-setup.md`.

Bullhorn setup tasks live in `to-dos/bullhorn-final-setup.md`.

LinkedIn setup tasks live in `to-dos/linkedin-final-setup.md`.

SourceWhale setup tasks live in `to-dos/sourcewhale-final-setup.md`.

Google Drive setup tasks live in `to-dos/google-drive-final-setup.md`.

## Plan First

For any real task, Codex should create a plan first, even if you do not ask for one. Codex should
save the plan in `plans/active/`, wait for you to review it, then implement it only after you
approve. When the work is done, Codex should move the plan to `plans/completed/`.

If the finished work still needs you to do something, Codex should create a plain-English handoff
in `to-dos/`.

## Before Asking Codex To Help

Use plain English. Good requests look like:

- "Create a plan for tracking candidates I need to follow up with this week."
- "Create a plan for tracking client follow-ups this week."
- "Add a reusable prompt for account meeting prep."
- "Create a plan for improving my hiring manager summaries."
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
