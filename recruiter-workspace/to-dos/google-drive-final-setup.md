# To-Do Handoff

Created: 2026-05-29

Related Plan: `recruiter-workspace/plans/completed/2026-05-29-google-drive-integration.md`

## Why This Exists

Google Drive setup depends on the account manager's Google account, Google Workspace admin rules, folder
structure, sharing rules, OAuth consent setup, approved scopes, and credential storage. Codex added
the safe workflow files, but account-specific setup still needs the account manager or Google Workspace
admin to finish.

## To-Dos

- [ ] Confirm which Google Drive workflow is in scope first: folder planning, file summaries,
      Google Docs, Google Sheets, Google Slides, sharing, cleanup, or handoffs.
- [ ] Confirm whether Codex should stay draft-only for now.
- [ ] Confirm the approved folder structure for candidates, clients, jobs, outreach, interview
      prep, admin, and completed work.
- [ ] Confirm whether the account manager uses My Drive, shared drives, or both.
- [ ] Confirm who is allowed to approve file creation, updates, moves, renames, exports, deletes,
      and permissions changes.
- [ ] If API work is needed, create or identify the Google Cloud project, enable the Drive API,
      configure OAuth consent, and choose the smallest useful OAuth 2.0 scopes.
- [ ] Confirm whether broad Drive access is allowed or whether Codex should use narrow per-file
      access where possible.
- [ ] Store Google OAuth client secrets, refresh tokens, access tokens, Drive exports, shared-link
      lists, private folder IDs, and connected-system secrets somewhere secure outside this
      repository.
- [ ] Do not store client secrets, OAuth tokens, Drive exports, shared-link lists, folder IDs, or
      credentials in Git.
- [ ] Share only non-secret setup details with Codex, such as which workflow is approved and
      whether write or sharing actions are allowed after review.

## What Codex Already Did

- Added a Google Drive assistant agent.
- Added a Google Drive integration guide.
- Added templates for folder planning, file summaries, handoffs, and reviewed sharing or update
  drafts.
- Updated workspace validation so Google Drive workflow files are checked.

## What The Recruiter Needs To Decide

- Should Google Drive work stay draft-only for now?
- Which workflow matters first: organizing folders, summarizing files, preparing handoffs, sharing,
  cleanup, or creating Google Docs/Sheets/Slides drafts?
- Who can approve Google Drive API access and OAuth consent setup?
- Which folders or shared drives should Codex use?
- What sharing rules should Codex follow?
- Should Drive notes eventually flow into Bullhorn, LinkedIn, Outlook, or SourceWhale workflows?

## Helpful Context

Google Drive API work uses OAuth 2.0, configured consent, Drive API scopes, file resources, folder
resources, and permissions. Start with the smallest useful access and avoid broad scopes unless the
account manager and Google Workspace admin approve them.

Useful references:

- <https://developers.google.com/workspace/guides/configure-oauth-consent>
- <https://developers.google.com/workspace/drive/api/guides/api-specific-auth>
- <https://developers.google.com/workspace/drive/api/guides/about-files>
- <https://developers.google.com/workspace/drive/api/guides/folder>
- <https://developers.google.com/workspace/drive/api/guides/manage-sharing>

## When This Is Done

The handoff is complete when the account manager has confirmed the Google Drive workflow, decided whether
Codex should stay draft-only, stored any credentials securely outside Git, confirmed the folder
structure, and confirmed which approved Drive actions Codex may prepare for review.
