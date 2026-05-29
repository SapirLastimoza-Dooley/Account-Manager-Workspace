# Account Manager Positioning

Status: Approved

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/candidate-organizer.md`

## Plain-English Request Summary

Sapir noticed the repo was initially described as if it were only for a tech recruiter. The repo
should instead reflect that the primary user is an account manager who also does some recruiting
work. Recruiting workflows should stay available, but the repo's main identity, onboarding, docs,
templates, and validation should use account management language where appropriate.

## Goal

Update the repo so it clearly supports an account manager first, with recruiting as one important
part of the work rather than the entire purpose of the workspace.

## Why This Agent

The candidate organizer agent is the closest existing fit because this is a workspace organization
task: it keeps work structured, factual, and privacy-aware while preserving recruiting-specific
guardrails where candidate workflows are still involved.

## Inputs Needed

- Approval to implement this plan.
- Confirmation only if the visible folder/package naming should be renamed from recruiting-focused
  names, instead of keeping paths stable and updating the human-facing wording.

## Privacy Check

Sensitive details to avoid or remove:

- Real candidate names, resumes, compensation details, availability, interview notes, or private
  messages.
- Confidential client, account, customer, hiring-manager, or company information.
- Any account-management examples that expose private renewal, revenue, escalation, or contract
  details.

## Proposed Steps

1. Update the root project identity in `AGENTS.md`, `README.md`, and `package.json` so the repo is
   for an account manager who also handles recruiting work.
2. Update recruiter-facing onboarding docs, especially `recruiter-workspace/README.md` and
   `recruiter-workspace/START_HERE.md`, so daily workflows include account management language and
   recruiting language where relevant.
3. Review agents, docs, templates, and to-do handoffs for places that say "the recruiter" or
   "tech recruiter" when "account manager" or "account manager/recruiter" would be clearer.
4. Keep candidate-specific language where the workflow is genuinely about recruiting, sourcing,
   outreach, screens, or candidate records.
5. Add or update account-management-friendly workflow docs/templates if the existing set has no
   clear home for client/account notes, follow-ups, relationship updates, or meeting prep.
6. Update `development/scripts/validate-workspace.mjs` so validation expects the new account
   manager positioning and still checks recruiting privacy guardrails.
7. Run formatting/checks, then move this plan to `recruiter-workspace/plans/completed/` after the
   approved work is complete.

## Test-First Check

Expected failing or missing check:

- Before implementation, update or identify a validation check that fails while the repo still says
  it is only for a tech recruiter or only a recruiting workspace.
- The check should also preserve candidate-data privacy expectations because recruiting remains in
  scope.

How this will be verified after implementation:

- Run `npm run check`.
- Re-scan for outdated identity wording such as "for helping a tech recruiter" and confirm remaining
  recruiting language is intentionally tied to candidate or hiring workflows.

## Review Notes

Changes requested before implementation:

- Sapir approved the plan.

## Implementation Log

- Draft plan created.
- Plan approved by Sapir.
- Added the validation expectation first: the workspace check now requires account-manager
  positioning in the root guardrails and README, plus account-management agent/template files.
- Confirmed the new validation failed before implementation because account-manager positioning and
  account-management files were missing.
- Updated root repo identity, package metadata, onboarding docs, workflow docs, agents, templates,
  and setup handoffs to describe the workspace as account-manager-first with recruiting support.
- Added `recruiter-workspace/agents/account-manager-assistant.md`.
- Added `recruiter-workspace/templates/account-follow-up-plan.md`,
  `recruiter-workspace/templates/account-meeting-prep.md`, and
  `recruiter-workspace/templates/client-account-note.md`.
- Ran `npm run test`; it passed.
- Ran `npm run check`; it passed.

## Completion Checklist

- [x] Plan reviewed and approved
- [x] Work implemented
- [x] `npm run check` passed
- [x] Plan moved to `plans/completed/`
- [x] To-do handoff created if account-manager input is still needed
- [x] Final summary shared with reviewer
- [x] Reviewer asked to review and commit if everything looks good

## Outcome

The repo now describes the primary user as an account manager who also does recruiting work. Core
docs, validation, reusable agents, templates, and setup handoffs were updated so account management
is the main frame and candidate-specific recruiting guardrails remain in place.

## Final Summary For Reviewer

Short plain-English summary to share after completion:

- Repo positioning updated from recruiter-only to account-manager-first with recruiting support.
- Added account-management agent and templates for client notes, meeting prep, and follow-ups.
- Validation updated so the repo does not drift back to recruiter-only language.
