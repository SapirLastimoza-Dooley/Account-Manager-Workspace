# Microsoft Teams Integration

Status: Completed

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/outlook-assistant.md`

## Plain-English Request Summary

Sapir asked Codex to implement a Microsoft Teams integration for the recruiting workspace. This
should add a safe, review-first Teams workflow for recruiting communication, interview meetings,
and collaboration notes without automatically sending messages, creating meetings, or exposing
candidate data.

## Goal

Add a Codex-first Microsoft Teams integration workflow that helps the recruiter prepare Teams
messages, meeting details, and recruiting collaboration notes while keeping final Teams actions
under recruiter review and approval.

## Why This Agent

The Outlook assistant is the best existing match because Teams and Outlook both rely on Microsoft
account access, Microsoft Graph permissions, calendar workflows, and review-first communication
rules. As part of implementation, this plan should add a dedicated Teams assistant agent so future
Teams work has clearer boundaries.

## Inputs Needed

- Confirm whether Teams is tied to a Microsoft 365 work account.
- Confirm whether the recruiter wants Teams meetings only, Teams messages only, channel updates,
  or all three.
- Confirm whether her organization requires IT/admin approval for Microsoft Graph permissions.
- Confirm whether Codex should only draft Teams content or eventually create meetings/messages
  after explicit approval.

## Privacy Check

Sensitive details to avoid or remove:

- Full resumes
- Private Teams threads
- Personal phone numbers or addresses
- Compensation history
- Interview feedback that has not been approved for sharing
- Protected characteristics or demographic details
- Confidential client or hiring-manager information

## Proposed Steps

1. Verify current official Microsoft Graph guidance for Teams, online meetings, delegated access,
   and least-privilege permissions before writing implementation docs.
2. Add a Teams-specific agent in `recruiter-workspace/agents/teams-assistant.md`.
3. Add a plain-English Teams guide in `recruiter-workspace/docs/teams-integration.md`.
4. Add practical Teams templates for message drafts, meeting prep, and recruiting collaboration
   notes if they reduce daily confusion.
5. Add a final setup handoff in `recruiter-workspace/to-dos/teams-final-setup.md`.
6. Update recruiter-facing onboarding docs so Teams appears with the other integrations.
7. Update workspace validation so Teams files and safety language are required.
8. Run `npm run check`.
9. Move this plan to `recruiter-workspace/plans/completed/` after implementation and checks pass.

## Test-First Check

Expected failing or missing check:

- First update `development/scripts/validate-workspace.mjs` to require the Teams agent, guide,
  setup handoff, and key safety terms. Run `npm run check` and confirm it fails because the Teams
  files or required terms are missing.

How this will be verified after implementation:

- Run `npm run check` again and confirm validation passes after the Teams files, docs, templates,
  and onboarding references are added.

## Review Notes

Changes requested before implementation:

- Reviewer approved the draft plan.

## Implementation Log

- Created draft plan for review.
- Verified current Microsoft Graph guidance for Teams APIs, Teams messages, and online meetings.
- Starting with the test-first validation update before adding Teams files.
- Updated workspace validation first and confirmed `npm run check` failed because Teams files were
  missing.
- Added Teams agent, guide, templates, setup handoff, and onboarding references.
- First full validation found one missing required phrase in the Teams guide; updated the safety
  wording.
- Ran `npm run check` successfully.
- Moving the approved plan to completed.

## Completion Checklist

- [x] Plan reviewed and approved
- [x] Work implemented
- [x] `npm run check` passed
- [x] Plan moved to `plans/completed/`
- [x] To-do handoff created if recruiter input is still needed
- [x] Final summary shared with reviewer
- [x] Reviewer asked to review and commit if everything looks good

## Outcome

The repo now has a safe, Codex-first Microsoft Teams integration workflow. The final Microsoft
account, Teams license, Graph app registration, permissions, and consent setup still need to happen
with the recruiter or Microsoft 365 admin, using the new to-do handoff.

## Final Summary For Reviewer

Added Teams-specific agent, docs, templates, validation, onboarding references, and final setup
to-dos. Checks passed. Please review the files and commit the changes if everything looks good.
