# Outlook Integration

Status: Completed

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/outlook-assistant.md`

## Goal

Add a safe Outlook integration workflow that helps the recruiter draft, review, and prepare
Outlook email/calendar work through Codex, with final setup steps separated into a to-do folder
for her Mac.

## Why This Agent

Outlook work touches candidate communications and calendar actions, so it needs its own agent
with explicit privacy, review, and no-auto-send rules.

## Inputs Needed

- Outlook account type: Microsoft 365 work account or personal Outlook account
- Whether she wants email only, calendar only, or both
- Whether her organization requires admin approval for Microsoft Graph permissions

## Privacy Check

Sensitive details to avoid or remove:

- Full resumes
- Private email threads
- Compensation history
- Personal phone numbers or addresses
- Protected characteristics

## Proposed Steps

1. Add an Outlook-specific Codex agent.
2. Add a plain-English Outlook integration guide.
3. Add Outlook templates for drafts and calendar prep.
4. Add a to-do folder with final machine-specific setup steps.
5. Update workspace validation so these files are required.
6. Run `npm run check`.

## Review Notes

Changes requested before implementation:

- The user asked to wire up Outlook and create a to-dos folder for final setup steps after cloning
  to her machine.

## Implementation Log

- Added `recruiter-workspace/agents/outlook-assistant.md`.
- Added `recruiter-workspace/docs/outlook-integration.md`.
- Added Outlook email and calendar templates.
- Added `recruiter-workspace/to-dos/outlook-final-setup.md`.
- Updated root and recruiter-facing README files.
- Updated validation to require the Outlook integration files and to-do folder.
- Ran `npm run check`.

## Completion Checklist

- [x] Plan reviewed and approved
- [x] Work implemented
- [x] `npm run check` passed
- [x] Plan moved to `plans/completed/`
- [x] Final summary shared with reviewer
- [x] Reviewer asked to review and commit if everything looks good

## Outcome

The repo now has a safe, Codex-first Outlook integration workflow. The final Microsoft account
and permission setup still needs to happen on the recruiter's Mac, using the new to-do file.

## Final Summary For Reviewer

Added Outlook-specific agent, docs, templates, and final setup to-dos. Checks passed. Please
review the files and commit the changes if everything looks good.
