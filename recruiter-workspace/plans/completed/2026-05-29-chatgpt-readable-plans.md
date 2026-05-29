# ChatGPT-Readable Plans

Status: Completed

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/candidate-organizer.md`

## Plain-English Request Summary

Sapir asked for plans to stay readable when a Codex chat is started from the ChatGPT app. Future
plans should not depend on local thread context alone.

## Goal

Ensure future plan files are easy to read and understand when a Codex chat is started from the
ChatGPT app, not only from this local workspace thread.

Plans should be self-contained enough that the reviewer can open the Markdown file and understand:

- What was requested
- Which agent was chosen
- What work is proposed
- What approval is needed before implementation
- What check will prove the work is complete

## Why This Agent

This is a workspace organization task. The candidate organizer agent is the closest fit because it
turns loose requests into clear structured next steps.

## Inputs Needed

- Existing plan workflow documentation
- Existing plan template
- Existing validation script
- Any ChatGPT app access limits the reviewer already knows about

## Privacy Check

Sensitive details to avoid or remove:

- Candidate data
- Private email or message threads
- Account credentials, tokens, or private folder IDs
- Confidential hiring or company details

## Proposed Steps

1. Update the plan workflow documentation so every plan is written as a readable standalone
   Markdown file for both local Codex and ChatGPT app Codex sessions.
2. Update the plan template with a small readability expectation, such as a plain-English request
   summary or context section.
3. Keep paths and file references plain enough to understand without relying on clickable local
   editor links.
4. Update validation so the plan template and workflow keep the ChatGPT-readable guidance.
5. Run `npm run check` after the approved changes are implemented.

## Test-First Check

Expected failing or missing check:

- `npm run test` should fail or be missing coverage until the workspace validator checks for
  ChatGPT-readable plan guidance in the plan workflow and template.

How this will be verified after implementation:

- Run `npm run check`.
- Confirm the updated plan template can be understood as plain Markdown without relying on this
  specific Codex thread for context.

## Review Notes

Changes requested before implementation:

- Approved by reviewer on 2026-05-29.

## Implementation Log

- Draft plan created for reviewer approval.
- Reviewer approved the plan on 2026-05-29.
- Added validator checks for ChatGPT-readable plan guidance.
- Confirmed `npm run test` failed before implementation because the workflow and template were
  missing the new guidance.
- Updated the plan workflow documentation with a ChatGPT app readability section.
- Updated the plan template with a plain-English request summary section.
- Confirmed `npm run test` passed after implementation.
- Moved this plan to `plans/completed/`.
- Confirmed `npm run check` passed after moving the plan.
- No separate to-do handoff was needed because there is no remaining recruiter action beyond review
  and commit.

## Completion Checklist

- [x] Plan reviewed and approved
- [x] Work implemented
- [x] `npm run check` passed
- [x] Plan moved to `plans/completed/`
- [x] To-do handoff created if recruiter input is still needed
- [x] Final summary shared with reviewer
- [x] Reviewer asked to review and commit if everything looks good

## Outcome

Future plans now have explicit guidance to work as standalone Markdown for ChatGPT app Codex
sessions. The recruiter should review the changed workflow, template, and validation updates.

## Final Summary For Reviewer

- Added a ChatGPT app readability rule to the plan workflow.
- Added a plain-English request summary section to the plan template.
- Added validation so this guidance stays present.
