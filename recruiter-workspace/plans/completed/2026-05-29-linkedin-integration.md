# LinkedIn Integration

Status: Completed

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/candidate-organizer.md`

## Goal

Add a safe LinkedIn integration workflow for Codex so the recruiter can prepare LinkedIn sourcing,
profile review, outreach, job posting, and ATS sync work while keeping candidate data protected and
requiring recruiter review before anything is sent to LinkedIn or copied into another system.

## Why This Agent

LinkedIn work usually starts with candidate and pipeline organization. The candidate organizer
agent is the closest existing fit because it turns limited recruiting notes into clear workflow
records without inventing facts, storing unnecessary sensitive details, or ranking candidates by
protected characteristics.

## Inputs Needed

- Whether this should support LinkedIn Recruiter, LinkedIn Talent Solutions APIs, basic profile
  review, job posting, or outreach drafting first
- Whether the recruiter has approved LinkedIn Talent Solutions partner access
- LinkedIn Developer App details, if API access is already approved
- Whether this should connect to Bullhorn later or stay as a standalone Codex workflow
- Which first tasks matter most: sourcing notes, profile summaries, outreach drafts, job posting
  preparation, InMail history, one-click export, or ATS sync
- Whether the first version should be read-only or include reviewed write/update steps

## Privacy Check

Sensitive details to avoid or remove:

- Full resumes
- Private LinkedIn messages or InMail threads unless truly needed for a reviewed workflow
- Personal phone numbers, addresses, or private email addresses unless required for a
  recruiter-approved update
- Compensation history
- Protected characteristics
- Confidential client or hiring manager information
- LinkedIn OAuth client secrets, access tokens, refresh tokens, API keys, organization URNs,
  contract URNs, and member identifiers unless needed for local setup

## Proposed Steps

1. Add a LinkedIn-specific Codex agent with clear read-only, outreach, and write-safety rules.
2. Add a plain-English LinkedIn integration guide in `recruiter-workspace/docs/`.
3. Add LinkedIn templates for sourcing notes, profile review notes, outreach drafts, and reviewed
   sync/update drafts.
4. Add a to-do handoff for LinkedIn access checks, developer app setup, approved API scope, and
   credential storage.
5. Update workspace validation so the LinkedIn agent, guide, templates, and handoff are required.
6. Update recruiter workspace README/start files so the LinkedIn workflow is easy to find.
7. Use official LinkedIn documentation for implementation notes:
   - LinkedIn API overview:
     <https://learn.microsoft.com/en-us/linkedin/>
   - Getting access to LinkedIn APIs:
     <https://learn.microsoft.com/linkedin/shared/authentication/getting-access>
   - Sign in with LinkedIn using OpenID Connect:
     <https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/sign-in-with-linkedin-v2>
   - Recruiter System Connect overview:
     <https://learn.microsoft.com/en-us/linkedin/talent/recruiter-system-connect>
   - Job Posting API overview:
     <https://learn.microsoft.com/en-us/linkedin/talent/job-postings/api/overview>
8. Keep the first version conservative:
   - Codex can prepare sourcing searches, profile summaries, outreach drafts, and reviewed sync
     drafts.
   - Codex should not scrape LinkedIn, bypass LinkedIn access rules, or automate actions that
     violate LinkedIn terms.
   - Codex should not send messages, post jobs, sync records, or update ATS data without explicit
     approval immediately before that action.
   - API credentials and tokens should never be committed to the repository.
9. Run `npm run check` after implementation.

## Review Notes

Changes requested before implementation:

- The user asked to implement a LinkedIn integration.
- The reviewer approved the plan on 2026-05-29.

## Implementation Log

- Started implementation after reviewer approval.
- Added `recruiter-workspace/agents/linkedin-assistant.md`.
- Added `recruiter-workspace/docs/linkedin-integration.md`.
- Added LinkedIn sourcing, profile note, outreach, and sync/update templates.
- Added `recruiter-workspace/to-dos/linkedin-final-setup.md`.
- Updated README files so LinkedIn setup is easy to find.
- Updated workspace validation to require LinkedIn integration files.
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

The repo now has a safe, Codex-first LinkedIn integration workflow. The final LinkedIn product,
Talent Solutions access, developer app, credential storage, and approved API scope still need to be
confirmed using the new to-do handoff.

## Final Summary For Reviewer

Added LinkedIn-specific agent, docs, templates, validation, and final setup to-dos. Checks passed.
Please review the files and commit the changes if everything looks good.
