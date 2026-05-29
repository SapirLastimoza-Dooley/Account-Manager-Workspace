# Automatic Plan And Handoff Rules

Status: Completed

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/candidate-organizer.md`

## Goal

Ensure future Codex sessions create a plan for every actionable request, even when the recruiter
does not explicitly ask for one, and create a readable to-do handoff whenever completed work still
needs recruiter input.

## Why This Agent

This is a workspace organization task. The candidate organizer agent is the closest fit because it
turns loose requests into clear structured next steps.

## Inputs Needed

- Existing plan workflow files
- Existing template and validation structure

## Privacy Check

Sensitive details to avoid or remove:

- Candidate data
- Private emails
- Account credentials

## Proposed Steps

1. Update the repo-level Codex instructions.
2. Update the plan workflow documentation.
3. Update the plan template completion checklist.
4. Add a reusable to-do handoff template.
5. Update recruiter-facing onboarding language.
6. Update validation so these rules stay present.
7. Run `npm run check`.

## Review Notes

Changes requested before implementation:

- Make plans automatic for any request.
- Create a human-readable handoff document when completed work needs recruiter input.

## Implementation Log

- Updated `AGENTS.md`.
- Updated `recruiter-workspace/docs/plan-workflow.md`.
- Updated `recruiter-workspace/templates/plan.md`.
- Added `recruiter-workspace/templates/to-do-handoff.md`.
- Updated recruiter-facing README and start-here docs.
- Updated workspace validation.
- Ran `npm run check`.

## Completion Checklist

- [x] Plan reviewed and approved
- [x] Work implemented
- [x] `npm run check` passed
- [x] Plan moved to `plans/completed/`
- [x] To-do handoff created if recruiter input is still needed
- [x] Final summary shared with reviewer
- [x] Reviewer asked to review and commit if everything looks good

## Outcome

Future Codex sessions should now create plans automatically and produce handoff documents for any
remaining human action.

## Final Summary For Reviewer

Added automatic planning and human-readable to-do handoff requirements. Please review and commit
if everything looks good.
