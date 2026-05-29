# LinkedIn Integration

This workspace is designed to use LinkedIn through Codex with a review-first workflow. The goal is
to help prepare sourcing, profile review, outreach, job posting, and ATS sync work while keeping
the account manager in control of anything that sends data to LinkedIn or another recruiting
system.

## Recommended Approach

Start with a conservative Codex workflow before connecting any API:

- Prepare sourcing searches and profile review notes.
- Draft outreach and InMail text for account-manager review.
- Prepare job posting and sync drafts without sending them.
- Confirm whether the account manager has LinkedIn Talent Solutions partner access before planning API
  work.
- Store credentials outside the repository.

For basic sign-in, LinkedIn uses OAuth 2.0 and supports Sign in with LinkedIn using OpenID
Connect. Talent Solutions features such as Recruiter System Connect and Job Posting APIs require
approved access and may require a LinkedIn partner agreement.

## Access Notes

LinkedIn API access depends on the product:

1. Basic developer access may support Sign in with LinkedIn using OpenID Connect.
2. Talent Solutions integrations require approved LinkedIn access.
3. Recruiter System Connect is for syncing data between an ATS and LinkedIn Recruiter.
4. Job Posting APIs are for approved posting workflows and may not be available to new partners.
5. API credentials, access tokens, refresh tokens, API keys, organization URNs, and contract URNs
   should not be committed to this repo.

## Safety Rules

- Codex may prepare LinkedIn sourcing criteria, summaries, notes, outreach drafts, and reviewed
  sync drafts.
- Codex should not scrape LinkedIn or bypass LinkedIn access rules.
- Codex should not send connection requests, messages, InMail, or outreach without explicit
  approval immediately before sending.
- Codex should not post jobs, sync records, or update ATS data without explicit approval.
- Codex should not delete, bulk-edit, or mass-message LinkedIn data.
- Candidate data should be summarized before use.
- Full resumes, private InMail threads, compensation history, and token values should not be
  pasted into Codex unless truly necessary.
- Do not infer protected characteristics or fill missing candidate facts.

## Useful LinkedIn Tasks

- Prepare Boolean sourcing searches
- Summarize a short professional profile into a recruiting note
- Draft candidate outreach or InMail for review
- Turn LinkedIn profile facts into a Bullhorn-ready note draft
- Prepare job posting fields before an approved posting workflow
- Prepare Recruiter System Connect questions for an ATS or LinkedIn admin
- Compare a short candidate summary against job requirements without ranking on protected traits

## Setup Notes

Final LinkedIn setup depends on the account manager's LinkedIn product, account permissions, and
approved API access. The account-manager handoff lives in:

- `recruiter-workspace/to-dos/linkedin-final-setup.md`

## Official References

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
