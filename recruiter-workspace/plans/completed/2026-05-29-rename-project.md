# Rename Project

Status: Approved

Created: 2026-05-29

Requested By: User

Selected Agent: account-manager-assistant

## Plain-English Request Summary

Rename the project from "Victoria" to a clearer name that explains what the workspace does for
account management, client follow-up, and recruiting work.

## Goal

Update the project-facing name to a functional, plain-English name. Recommended new name: "Client
Relationship and Recruiting Workspace".

## Why This Agent

The account-manager-assistant agent is the best fit because this is a broad workspace identity
change for account-management work, not a candidate-specific or tool-specific workflow.

## Inputs Needed

- Approval of the recommended new name, or a different preferred name.
- Confirmation on whether the folder should also be renamed from `Victoria` after metadata and
  documentation are updated.

## Privacy Check

Sensitive details to avoid or remove:

- No candidate, client, compensation, contract, or private account details are needed for this
  rename.
- The new name should describe the workspace function without exposing private business details.

## Proposed Steps

1. Update the package name from `victoria-account-manager-workspace` to a functional package slug.
2. Update the README title from "Victoria Account Manager Workspace" to the approved project name.
3. Search the workspace for any remaining references to "Victoria" and update only project-name
   references.
4. Run `npm run check` to confirm formatting and workspace validation still pass.
5. If folder rename is approved, provide or perform the safest follow-up path for renaming
   `C:\Users\sapir\Victoria` after file edits are complete.

## Test-First Check

Expected failing or missing check:

- Before implementation, `rg -n "Victoria"` shows the current project name still appears in
  project-facing files.

How this will be verified after implementation:

- Run `rg -n "Victoria"` to confirm project-name references are gone or intentionally retained.
- Run `npm run check` to confirm the workspace still validates.

## Review Notes

Changes requested before implementation:

- Approved recommended name: Client Relationship and Recruiting Workspace.

## Implementation Log

- 2026-05-29: Confirmed the old project name appears in README and the npm package slug before
  editing.
- 2026-05-29: Updated README title, package slug, package lock slug, and package description to the
  approved functional name.
- 2026-05-29: First `npm run check` failed because README needed the exact positioning phrase
  "client follow-ups"; restored that wording.
- 2026-05-29: `npm run check` passed after the README wording fix.
- 2026-05-29: Created a handoff for the optional Windows folder rename because the active workspace
  folder is still named `Victoria`.

## Completion Checklist

- [x] Plan reviewed and approved
- [x] Work implemented
- [x] `npm run check` passed
- [x] Plan moved to `plans/completed/`
- [x] To-do handoff created if account-manager input is still needed
- [x] Final summary shared with reviewer
- [x] Reviewer asked to review and commit if everything looks good

## Outcome

The project-facing name changed from "Victoria Account Manager Workspace" to "Client Relationship
and Recruiting Workspace". The npm package slug changed from `victoria-account-manager-workspace`
to `client-relationship-recruiting-workspace`. The local Windows folder still needs an account
manager decision if the folder path should also change.

## Final Summary For Reviewer

- Renamed the project in README and package metadata.
- Kept account-management positioning language that the workspace validator expects.
- Added a handoff for the optional local folder rename.
- Ran `npm run check`; it passed.
