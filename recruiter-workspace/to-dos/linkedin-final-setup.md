# To-Do Handoff

Created: 2026-05-29

Related Plan: `recruiter-workspace/plans/completed/2026-05-29-linkedin-integration.md`

## Why This Exists

LinkedIn API access depends on the account manager's LinkedIn product, developer app, Talent Solutions
approval, partner agreement status, and permission settings. Codex added the safe workflow files,
but account-specific setup still needs the account manager, LinkedIn admin, ATS admin, or LinkedIn
representative to finish.

## To-Dos

- [ ] Confirm which LinkedIn product is in scope: LinkedIn Recruiter, Talent Solutions APIs,
      basic profile review, job posting, or outreach drafting.
- [ ] Confirm whether the account manager has approved LinkedIn Talent Solutions partner access.
- [ ] Confirm whether API work is needed now or whether draft-only Codex support is enough.
- [ ] If API work is needed, create or locate the LinkedIn Developer App.
- [ ] Confirm the allowed OAuth 2.0 scopes and whether OpenID Connect is needed.
- [ ] Confirm whether Recruiter System Connect, Job Posting API, or another Talent Solutions API
      is approved for this account.
- [ ] Store LinkedIn client secrets, access tokens, refresh tokens, API keys, organization URNs,
      contract URNs, and member identifiers somewhere secure outside this repository.
- [ ] Do not store client secrets, access tokens, refresh tokens, API keys, or LinkedIn member
      identifiers in Git.
- [ ] Share only non-secret setup details with Codex, such as which workflow is approved and
      whether write actions are allowed after review.

## What Codex Already Did

- Added a LinkedIn assistant agent.
- Added a LinkedIn integration guide.
- Added templates for sourcing searches, profile notes, outreach drafts, and reviewed sync or
  update drafts.
- Updated workspace validation so LinkedIn workflow files are checked.

## What The Recruiter Needs To Decide

- Should LinkedIn work stay draft-only for now?
- Which LinkedIn workflow matters first: sourcing, profile review, outreach, job posting, or ATS
  sync?
- Who can approve LinkedIn API access and permissions?
- Should LinkedIn notes eventually flow into Bullhorn?

## Helpful Context

LinkedIn uses OAuth 2.0 for API authorization. Basic sign-in can use OpenID Connect. Talent
Solutions features such as Recruiter System Connect and Job Posting APIs require approved access,
and some API programs require partner approval or may not accept new partnerships.

Official references:

- <https://learn.microsoft.com/en-us/linkedin/>
- <https://learn.microsoft.com/linkedin/shared/authentication/getting-access>
- <https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/sign-in-with-linkedin-v2>
- <https://learn.microsoft.com/en-us/linkedin/talent/recruiter-system-connect>
- <https://learn.microsoft.com/en-us/linkedin/talent/job-postings/api/overview>

## When This Is Done

The handoff is complete when the account manager has confirmed the LinkedIn product, decided whether
Codex should stay draft-only, stored any credentials securely outside Git, and confirmed which
approved LinkedIn actions Codex may prepare for review.
