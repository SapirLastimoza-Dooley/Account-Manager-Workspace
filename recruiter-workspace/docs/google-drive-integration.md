# Google Drive Integration

This workspace is designed to use Google Drive through Codex with a review-first workflow. The goal
is to help organize recruiting files, prepare document summaries, create handoff drafts, and plan
reviewed sharing or update work while keeping the account manager in control of anything that changes
Drive.

## Recommended Approach

Start with a conservative Codex workflow before connecting any API:

- Prepare folder plans and file naming suggestions.
- Summarize short account-manager-approved document notes without copying full resumes or private
  threads.
- Prepare Google Docs, Sheets, or Slides handoff drafts for account-manager review.
- Prepare sharing and permissions requests without applying them.
- Confirm which Drive folders, shared drives, and file types are in scope.
- Store credentials outside the repository.

If API access is needed, use Google Drive API with OAuth 2.0 and least-privilege scopes. Prefer
per-file or narrow access where possible, such as `drive.file`, before considering broad Drive
access. Broad scopes can require extra Google review and should not be used unless the account manager
and account admin approve that need.

## Access Notes

Google Drive setup depends on the account and the workflow:

1. Draft-only Codex support does not need Google credentials.
2. Real Drive API work needs a Google Cloud project, the Drive API enabled, OAuth consent setup,
   and approved credentials.
3. File and folder organization uses Drive file resources. Folders are Drive files with a folder
   MIME type.
4. Sharing uses Drive permissions. Sharing rules should be confirmed before Codex prepares any
   permission change.
5. Shared drives may have organization rules that differ from My Drive.
6. OAuth client secrets, refresh tokens, access tokens, Drive exports, shared-link lists, and
   private folder IDs should not be committed to this repo.

## Safety Rules

- Codex may prepare folder plans, file summaries, naming suggestions, document handoffs, and
  reviewed sharing or update drafts.
- Codex should not create, move, rename, export, delete, or update Google Drive files or folders
  without explicit approval immediately before the action.
- Codex should not make files public, bulk-share folders, change permissions, transfer ownership,
  or expose private folder IDs without explicit approval.
- Codex should not upload full resumes, private threads, compensation history, or confidential
  client information unless the account manager approves that specific workflow.
- Candidate data should be summarized before use.
- Do not infer protected characteristics or fill missing candidate facts.
- Use fictional clients, candidates, and sample files for testing unless the account manager approves a specific
  real-data workflow.

## Useful Google Drive Tasks

- Prepare a recruiting folder structure
- Create file naming suggestions for candidate, client, job, and outreach files
- Summarize a short Google Doc into a candidate note or next action
- Prepare a Drive handoff for a hiring manager or account manager
- Prepare a reviewed sharing request with recipient, role, expiration, and reason
- Turn Drive notes into a Bullhorn, LinkedIn, Outlook, or SourceWhale-ready draft
- Prepare cleanup recommendations without deleting or moving files

## Setup Notes

Final Google Drive setup depends on the account manager's Google account, Google Workspace admin rules,
folder structure, sharing rules, OAuth consent setup, and approved scopes. The account-manager handoff
lives in:

- `recruiter-workspace/to-dos/google-drive-final-setup.md`

## Official References

- Google Workspace OAuth consent setup:
  <https://developers.google.com/workspace/guides/configure-oauth-consent>
- Google Drive API scopes:
  <https://developers.google.com/workspace/drive/api/guides/api-specific-auth>
- Google Drive files and folders:
  <https://developers.google.com/workspace/drive/api/guides/about-files>
- Create and populate folders:
  <https://developers.google.com/workspace/drive/api/guides/folder>
- Share files, folders, and drives:
  <https://developers.google.com/workspace/drive/api/guides/manage-sharing>
