# TDD Workflow

Status: Completed

Created: 2026-05-29

Requested By: Recruiter

Selected Agent: `recruiter-workspace/agents/candidate-organizer.md`

## Goal

Make the repo's working instructions clearly require test-driven development for future code and workflow changes.

## Why This Agent

The request is about keeping work in this recruiting workspace organized and consistent. The candidate organizer agent is the closest fit because it focuses on turning messy work into clear, structured entries without adding unnecessary detail.

## Inputs Needed

- Reviewer confirmation that TDD should apply to all meaningful code and workflow changes.
- Reviewer preference for how strict the rule should be when a task is documentation-only or cannot reasonably be tested.

## Privacy Check

Sensitive details to avoid or remove:

- Candidate names, resumes, private emails, phone numbers, addresses, compensation history, or confidential company details.
- Any test examples that rely on real candidate data.

## Proposed Steps

1. Update the repo workflow documentation to say that meaningful changes should start with a failing or missing test/check before implementation.
2. Add plain-English guidance for non-coding cases, such as documenting the expected behavior first and then running the closest available validation.
3. Update completion guidance so future work records the test or check used before implementation.
4. Run `npm run check` after the approved changes.

## Test-First Check

Expected failing or missing check:

- `npm run test` should fail until the repo instructions, plan workflow, and plan template include TDD guidance.

How this will be verified after implementation:

- `npm run check` should pass after the TDD guidance and validation expectations are in place.

## Review Notes

Changes requested before implementation:

- Reviewer approved the draft plan.

## Implementation Log

- Added validation expectations for TDD guidance before updating the docs.
- Confirmed `npm run test` failed because the TDD guidance was missing.
- Updated `AGENTS.md`, `recruiter-workspace/docs/plan-workflow.md`, and `recruiter-workspace/templates/plan.md` with test-first guidance.
- Confirmed `npm run test` passed after implementation.
- Confirmed `npm run check` passed before moving the plan to completed.
- Confirmed no separate to-do handoff was needed.
- Confirmed `npm run check` passed after moving the plan to completed.

## Completion Checklist

- [x] Plan reviewed and approved
- [x] Work implemented
- [x] `npm run check` passed
- [x] Plan moved to `plans/completed/`
- [x] To-do handoff created if recruiter input is still needed
- [x] Final summary shared with reviewer
- [x] Reviewer asked to review and commit if everything looks good

## Outcome

The repo now records and validates a test-first workflow for meaningful Codex work.

## Final Summary For Reviewer

Short plain-English summary to share after completion:

- Added TDD guidance to the main Codex instructions.
- Added a test-first section to the plan workflow and plan template.
- Updated workspace validation so missing TDD guidance is caught by `npm run check`.
