# Bullhorn Integration

Status: Completed

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/candidate-organizer.md`

## Goal

Add a safe Bullhorn integration workflow for Codex so the recruiter can prepare candidate,
job, placement, and follow-up work with Bullhorn while keeping sensitive candidate data protected
and requiring recruiter review before anything is written back to Bullhorn.

## Why This Agent

Bullhorn is the source of truth for candidate and pipeline records. The candidate organizer agent
is the closest existing fit because it already focuses on turning messy recruiting notes into clean
candidate workflow records without inventing facts or storing unnecessary sensitive details.

## Inputs Needed

- Bullhorn account type and data center, if known
- Bullhorn REST API client ID and client secret from Bullhorn Support
- API username allowed to use the Bullhorn REST API
- Whether the first version should be read-only or allow reviewed updates
- Which objects matter first: candidates, jobs, submissions, notes, tasks, placements, or contacts
- Whether the recruiter wants local setup steps only, or a Codex helper script after credentials
  are available

## Privacy Check

Sensitive details to avoid or remove:

- Full resumes
- Private email threads
- Compensation history
- Personal phone numbers or addresses unless required for a recruiter-approved Bullhorn update
- Protected characteristics
- Client confidential information
- Bullhorn OAuth client secret, access tokens, refresh tokens, and `BhRestToken`

## Proposed Steps

1. Add a Bullhorn-specific Codex agent with clear read/write safety rules.
2. Add a plain-English Bullhorn integration guide in `recruiter-workspace/docs/`.
3. Add Bullhorn templates for candidate notes and reviewed record updates.
4. Add a to-do handoff for final Bullhorn API setup, credential storage, and permission checks.
5. Update workspace validation so the Bullhorn agent, guide, templates, and handoff are required.
6. Use official Bullhorn docs for the implementation notes:
   - REST API getting started:
     <https://bullhorn.github.io/Getting-Started-with-REST/>
   - OAuth authorization:
     <https://bullhorn.github.io/docs/oauth>
   - REST API reference:
     <https://bullhorn.github.io/rest-api-docs/index.html>
   - Bullhorn help article for authentication:
     <https://help.bullhorn.com/article/How-To-Authenticate-With-the-Bullhorn-REST-API>
7. Keep the first version conservative:
   - Codex can prepare searches, summaries, candidate notes, and update drafts.
   - Codex should not create, update, delete, merge, or mass-edit Bullhorn records without explicit
     approval immediately before the action.
   - API credentials and tokens should never be committed to the repository.
8. Run `npm run check` after implementation.

## Review Notes

Changes requested before implementation:

- The user asked to implement a Bullhorn integration.
- The reviewer approved the plan on 2026-05-29.

## Implementation Log

- Added `recruiter-workspace/agents/bullhorn-assistant.md`.
- Added `recruiter-workspace/docs/bullhorn-integration.md`.
- Added Bullhorn candidate note and record update templates.
- Added `recruiter-workspace/to-dos/bullhorn-final-setup.md`.
- Updated README files so Bullhorn setup is easy to find.
- Updated workspace validation to require Bullhorn integration files.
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

The repo now has a safe, Codex-first Bullhorn integration workflow. The final Bullhorn account,
REST API credential, token storage, and permission setup still needs to happen using the new to-do
handoff.

## Final Summary For Reviewer

Added Bullhorn-specific agent, docs, templates, validation, and final setup to-dos. Checks passed.
Please review the files and commit the changes if everything looks good.
