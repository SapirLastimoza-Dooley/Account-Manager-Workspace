# To-Do Handoff

Created: 2026-05-29

Related Plan: `recruiter-workspace/plans/completed/2026-05-29-sourcewhale-integration.md`

## Why This Exists

SourceWhale setup depends on the account manager's SourceWhale product, admin permissions, connected
systems, approved API access, sandbox availability, and credential storage. Codex added the safe
workflow files, but account-specific setup still needs the account manager, SourceWhale admin, ATS admin,
or SourceWhale representative to finish.

## To-Dos

- [ ] Confirm which SourceWhale workflow is in scope first: campaigns, outreach drafting,
      candidate/contact notes, follow-up review, analytics, enrichment, ATS sync, or CRM work.
- [ ] Confirm whether Codex should stay draft-only for now.
- [ ] Confirm whether the account manager has SourceWhale admin access.
- [ ] Confirm whether API work is approved for this account.
- [ ] If API work is needed, ask SourceWhale for the approved API documentation, API limits, and
      sandbox rules.
- [ ] Confirm whether a SourceWhale sandbox is available and use fictional candidates for testing.
- [ ] Confirm which connected systems matter: Bullhorn, LinkedIn, Outlook, another ATS/CRM, email
      provider, data provider, or storage service.
- [ ] Store SourceWhale API keys, sandbox credentials, access tokens, private API docs, customer
      data exports, and connected-system secrets somewhere secure outside this repository.
- [ ] Do not store client secrets, API keys, sandbox credentials, customer data exports, or tokens
      in Git.
- [ ] Share only non-secret setup details with Codex, such as which workflow is approved and
      whether write actions are allowed after review.

## What Codex Already Did

- Added a SourceWhale assistant agent.
- Added a SourceWhale integration guide.
- Added templates for campaign plans, candidate/contact notes, outreach drafts, follow-up reviews,
  and reviewed sync or update drafts.
- Updated workspace validation so SourceWhale workflow files are checked.

## What The Recruiter Needs To Decide

- Should SourceWhale work stay draft-only for now?
- Which workflow matters first: campaigns, outreach, follow-up, analytics, enrichment, or ATS sync?
- Who can approve SourceWhale admin and API access?
- Which systems should SourceWhale connect with first?
- Should SourceWhale notes eventually flow into Bullhorn, Outlook, or LinkedIn workflows?

## Helpful Context

SourceWhale has an integrations area for connected recruiting tools. Public SourceWhale API terms
refer to API keys, customer data, sandbox limits, API limits, and confidential API documentation.
Ask SourceWhale for account-specific documentation before planning real API calls.

Useful references:

- <https://sourcewhale.app/integrations>
- <https://sourcewhale.com/sourcewhale-api-terms-and-conditions/>

## When This Is Done

The handoff is complete when the account manager has confirmed the SourceWhale workflow, decided whether
Codex should stay draft-only, stored any credentials securely outside Git, and confirmed which
approved SourceWhale actions Codex may prepare for review.
