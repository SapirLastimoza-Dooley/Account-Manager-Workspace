# Google Drive Integration

Status: Completed

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/candidate-organizer.md`

## Goal

Add a safe Google Drive integration workflow for Codex so the recruiter can organize recruiting
documents, candidate notes, intake materials, outreach drafts, and handoff files while keeping
candidate data protected and requiring recruiter review before files are created, moved, shared,
deleted, or updated in Google Drive.

## Why This Agent

Google Drive work is mostly about organizing recruiting information into clear files, folders, and
notes. The candidate organizer agent is the closest existing fit because it turns messy candidate
information into structured, recruiter-reviewed records while avoiding invented facts and sensitive
personal details.

## Inputs Needed

- Whether this should support Google Drive files, Google Docs, Google Sheets, Google Slides, or all
  Drive file types first
- Which recruiting folders should exist or be used, such as candidates, clients, jobs, outreach,
  interview prep, or admin
- Whether Codex should only prepare file/folder plans or also create/update Drive items after
  approval
- Whether file sharing should be supported, and which sharing rules the recruiter wants
- Whether this should connect to Outlook, Bullhorn, LinkedIn, SourceWhale, or another workflow
- Whether any existing Drive folder structure should be preserved
- Whether the recruiter has approved Google account access for Codex

## Privacy Check

Sensitive details to avoid or remove:

- Full resumes unless truly needed for a recruiter-approved document workflow
- Private email, LinkedIn, SourceWhale, or client threads unless summarized first
- Personal phone numbers, addresses, or private email addresses unless required for an approved
  recruiting action
- Compensation history
- Protected characteristics
- Confidential client, hiring manager, job, offer, placement, or account information
- Google OAuth client secrets, refresh tokens, access tokens, Drive exports, shared-link lists, or
  private folder IDs

## Proposed Steps

1. Add a Google Drive-specific Codex agent with clear file organization, document drafting,
   sharing, deletion, and write-safety rules.
2. Add a plain-English Google Drive integration guide in `recruiter-workspace/docs/`.
3. Add Google Drive templates for folder planning, candidate document summaries, Drive file
   handoffs, and reviewed sharing/update requests.
4. Add a to-do handoff for Google account access, OAuth setup, folder decisions, sharing rules, and
   credential storage.
5. Update workspace validation so the Google Drive agent, guide, templates, and handoff are
   required.
6. Update recruiter workspace README/start files so the Google Drive workflow is easy to find.
7. Use official Google Drive API and Google Workspace references during implementation, and keep
   setup details plain-English for a non-coder reviewer.
8. Keep the first version conservative:
   - Codex can prepare folder plans, document summaries, file naming suggestions, handoff drafts,
     and reviewed update/share requests.
   - Codex should not create, move, rename, share, delete, export, or update Google Drive items
     without explicit approval immediately before that action.
   - Codex should not make files public, bulk-share folders, or change access permissions without
     explicit approval.
   - OAuth credentials, refresh tokens, access tokens, folder exports, and private folder IDs
     should never be committed to the repository.
   - If testing needs file examples, use fictional candidates and sample documents.
9. Run `npm run check` after implementation.

## Test-First Check

Expected failing or missing check:

- Update `development/scripts/validate-workspace.mjs` so it requires the new Google Drive agent,
  guide, templates, and setup handoff. Before the files are added, that validation should fail for
  the missing Google Drive integration files.

How this will be verified after implementation:

- Run `npm run check` and confirm workspace validation passes with the Google Drive files present
  and required privacy/setup phrases included.

## Review Notes

Changes requested before implementation:

- The user asked to implement a Google Drive integration.
- The reviewer approved the plan on 2026-05-29.

## Implementation Log

- Draft plan created for reviewer approval.
- Started implementation after reviewer approval.
- Updated workspace validation to require Google Drive integration files.
- Ran `npm run check` and confirmed the first check failed because Google Drive files were missing.
- Added `recruiter-workspace/agents/google-drive-assistant.md`.
- Added `recruiter-workspace/docs/google-drive-integration.md`.
- Added Google Drive folder plan, file summary, handoff, and share/update templates.
- Added `recruiter-workspace/to-dos/google-drive-final-setup.md`.
- Updated README files so Google Drive setup is easy to find.
- Ran `npm run check`.
- Moved this plan to `plans/completed/`.

## Completion Checklist

- [x] Plan reviewed and approved
- [x] Work implemented
- [x] `npm run check` passed
- [x] Plan moved to `plans/completed/`
- [x] To-do handoff created if recruiter input is still needed
- [x] Final summary shared with reviewer
- [x] Reviewer asked to review and commit if everything looks good

## Outcome

The repo now has a safe, Codex-first Google Drive integration workflow. The final Google Drive
workflow, OAuth consent setup, folder structure, sharing rules, approved scopes, and credential
storage still need to be confirmed using the new to-do handoff.

## Final Summary For Reviewer

Added Google Drive-specific agent, docs, templates, validation, and final setup to-dos. Checks
passed. Please review the files and commit the changes if everything looks good.
