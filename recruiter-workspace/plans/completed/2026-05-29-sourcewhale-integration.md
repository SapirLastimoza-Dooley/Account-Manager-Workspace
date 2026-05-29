# SourceWhale Integration

Status: Completed

Created: 2026-05-29

Requested By: Sapir

Selected Agent: `recruiter-workspace/agents/outreach-writer.md`

## Goal

Add a safe SourceWhale integration workflow for Codex so the recruiter can prepare sourcing,
campaign, outreach, follow-up, candidate note, and ATS sync work while keeping candidate data
protected and requiring recruiter review before anything is sent, synced, or changed in
SourceWhale or another recruiting system.

## Why This Agent

SourceWhale work is usually centered on sourcing and outbound recruiting campaigns. The outreach
writer agent is the closest existing fit because it helps prepare concise recruiter-reviewed
candidate messages while avoiding invented facts, sensitive details, and unapproved sending.

## Inputs Needed

- Whether this should support SourceWhale campaigns, candidate/contact lookups, enrichment,
  replies, follow-ups, ATS sync, analytics, or CRM work first
- Whether the recruiter has SourceWhale admin access and approved API access
- Whether SourceWhale should connect to Bullhorn, LinkedIn, Outlook, or another system
- Whether this first version should be read-only, draft-only, or include reviewed write/update
  steps
- Which SourceWhale fields should be used in Codex prompts and templates
- Whether a SourceWhale sandbox is available for testing with fictional data
- Any account-specific API docs or setup instructions SourceWhale provides to the recruiter

## Privacy Check

Sensitive details to avoid or remove:

- Full resumes
- Private email, LinkedIn, or SourceWhale message threads unless truly needed for a reviewed
  workflow
- Personal phone numbers, addresses, or private email addresses unless required for a
  recruiter-approved update
- Compensation history
- Protected characteristics
- Confidential client, hiring manager, campaign, or placement information
- SourceWhale API keys, sandbox credentials, access tokens, customer data exports, or private API
  documentation

## Proposed Steps

1. Add a SourceWhale-specific Codex agent with clear sourcing, campaign, outreach, sync, and
   write-safety rules.
2. Add a plain-English SourceWhale integration guide in `recruiter-workspace/docs/`.
3. Add SourceWhale templates for campaign planning, candidate/contact notes, outreach drafts,
   follow-up review, and reviewed sync/update drafts.
4. Add a to-do handoff for SourceWhale admin access, API access, sandbox availability, credential
   storage, and connected-system decisions.
5. Update workspace validation so the SourceWhale agent, guide, templates, and handoff are
   required.
6. Update recruiter workspace README/start files so the SourceWhale workflow is easy to find.
7. Use public SourceWhale references cautiously, and ask the recruiter for account-specific API
   documentation if real API work is needed:
   - SourceWhale integrations page:
     <https://sourcewhale.app/integrations>
   - SourceWhale API terms:
     <https://sourcewhale.com/sourcewhale-api-terms-and-conditions/>
8. Keep the first version conservative:
   - Codex can prepare campaign plans, sourcing notes, outreach drafts, follow-up drafts, and
     reviewed sync/update drafts.
   - Codex should not send messages, enroll candidates in campaigns, update records, trigger
     enrichment, or sync ATS data without explicit approval immediately before that action.
   - Codex should not scrape sites, bypass SourceWhale access controls, or recreate the SourceWhale
     product experience.
   - API credentials, sandbox credentials, tokens, private docs, and customer data exports should
     never be committed to the repository.
   - If sandbox testing is available, use only fictional candidate data unless the recruiter
     approves a specific real-data workflow.
9. Run `npm run check` after implementation.

## Review Notes

Changes requested before implementation:

- The user asked to implement a SourceWhale integration.
- The reviewer approved the plan on 2026-05-29.

## Implementation Log

- Draft plan created for reviewer approval.
- Started implementation after reviewer approval.
- Added `recruiter-workspace/agents/sourcewhale-assistant.md`.
- Added `recruiter-workspace/docs/sourcewhale-integration.md`.
- Added SourceWhale campaign plan, candidate/contact note, outreach draft, follow-up review, and
  sync/update templates.
- Added `recruiter-workspace/to-dos/sourcewhale-final-setup.md`.
- Updated README files so SourceWhale setup is easy to find.
- Updated workspace validation to require SourceWhale integration files.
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

The repo now has a safe, Codex-first SourceWhale integration workflow. The final SourceWhale
workflow, admin access, API access, sandbox availability, connected systems, and credential storage
still need to be confirmed using the new to-do handoff.

## Final Summary For Reviewer

Added SourceWhale-specific agent, docs, templates, validation, and final setup to-dos. Checks
passed. Please review the files and commit the changes if everything looks good.
