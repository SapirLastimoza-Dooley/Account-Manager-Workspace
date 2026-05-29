# To-Do Handoff

Created: 2026-05-29

Related Plan: recruiter-workspace/plans/completed/2026-05-29-rename-project.md

## Why This Exists

The project-facing name is now "Client Relationship and Recruiting Workspace", but the Windows
folder is still named `C:\Users\sapir\Victoria`. Renaming that folder is optional and should be done
when Codex and any editors are closed, so the active workspace does not lose its own path mid-task.

## To-Dos

- [ ] Decide whether to rename the folder from `Victoria` to `Client Relationship and Recruiting Workspace`.
- [ ] If yes, close Codex, VS Code, terminals, and file windows that are using this folder.
- [ ] Rename the folder in File Explorer, then reopen the workspace from the new folder.

## What Codex Already Did

- Updated the README title and opening description.
- Updated the npm package name in `package.json` and `package-lock.json`.
- Ran the workspace check successfully after the file-level rename.

## What The Account Manager Needs To Decide

- Whether the Windows folder name matters enough to change, or whether the project-facing name is
  enough.

## Helpful Context

Plain-English notes, links, or reminders:

- The folder rename is only about the local path on this computer.
- The safer folder name for tools is `Client-Relationship-Recruiting-Workspace` because it avoids
  spaces.

## When This Is Done

The handoff is complete when the account manager either renames the folder or decides to keep the
existing folder path.
