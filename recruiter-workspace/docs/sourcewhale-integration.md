# SourceWhale Integration

This workspace is designed to use SourceWhale through Codex with a review-first workflow. The goal
is to help prepare sourcing, campaign, outreach, follow-up, candidate note, analytics, and sync work
while keeping the account manager in control of anything that sends messages, changes SourceWhale records,
or updates another recruiting system.

## Recommended Approach

Start with a conservative Codex workflow before connecting any API:

- Prepare campaign plans and outreach drafts.
- Prepare candidate or contact notes from short account-manager-approved facts.
- Review replies and follow-up next steps without copying long private threads.
- Prepare ATS or CRM sync drafts without sending them.
- Confirm whether the account manager has SourceWhale admin access and approved API access before
  planning live API work.
- Store credentials outside the repository.

SourceWhale has an integrations area for connecting recruiting, CRM, data, email, storage, and
productivity tools. Public SourceWhale API terms describe API keys, customer data, sandbox use, API
limits, and confidential API documentation. Account-specific API details should come from the
account manager's SourceWhale account manager, admin, or approved documentation.

## Access Notes

SourceWhale setup depends on the account and the workflow:

1. Draft-only Codex support does not need SourceWhale credentials.
2. SourceWhale admin access may be needed to review integrations and connected systems.
3. API access, API keys, sandbox access, API limits, and private API documentation may require
   SourceWhale approval.
4. If a sandbox is available, use fictional candidate data unless the account manager approves a specific
   real-data workflow.
5. SourceWhale API keys, sandbox credentials, private docs, customer data exports, and connected
   system tokens should not be committed to this repo.

## Safety Rules

- Codex may prepare SourceWhale campaign plans, candidate notes, outreach drafts, follow-up
  reviews, analytics summaries, and reviewed sync drafts.
- Codex should not send messages, enroll candidates in campaigns, trigger follow-ups, enrich
  records, sync ATS data, create records, update records, delete records, or bulk-edit data without
  explicit approval immediately before the action.
- Codex should not scrape websites, bypass SourceWhale access controls, exceed API limits, or
  recreate the SourceWhale product experience.
- Candidate data should be summarized before use.
- Full resumes, private email threads, compensation history, and token values should not be pasted
  into Codex unless truly necessary.
- Do not infer protected characteristics or fill missing candidate facts.
- Do not use real personal data in SourceWhale sandbox testing unless the account manager has approved
  that specific workflow.

## Useful SourceWhale Tasks

- Prepare a campaign plan for a specific role or talent pool
- Draft SourceWhale campaign steps for account-manager review
- Summarize a candidate or contact into a short SourceWhale note
- Review replies and prepare follow-up next steps
- Prepare an ATS or CRM sync/update draft
- Turn SourceWhale campaign results into a short account-manager summary
- Compare a short candidate summary against job requirements without ranking on protected traits

## Setup Notes

Final SourceWhale setup depends on the account manager's SourceWhale product, account permissions,
connected systems, approved API access, sandbox availability, and credential storage. The account-manager
handoff lives in:

- `recruiter-workspace/to-dos/sourcewhale-final-setup.md`

## Official References

- SourceWhale integrations:
  <https://sourcewhale.app/integrations>
- SourceWhale API terms:
  <https://sourcewhale.com/sourcewhale-api-terms-and-conditions/>
