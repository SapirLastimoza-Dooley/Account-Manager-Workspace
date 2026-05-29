# Bullhorn Integration

This workspace is designed to use Bullhorn through Codex with a review-first workflow. The goal is
to help prepare candidate, job, submission, note, task, placement, and contact work while keeping
the account manager in control of anything that changes Bullhorn records.

## Recommended Approach

Use Bullhorn's REST API with OAuth 2.0. Bullhorn customers need REST API credentials from
Bullhorn Support before a local Codex helper can authenticate.

Keep the first version conservative:

- Start with read-only lookups and draft updates.
- Use record IDs whenever possible.
- Require review before any create, update, delete, merge, or mass-edit action.
- Store credentials outside the repository.
- Never paste tokens or client secrets into plans, docs, prompts, or candidate notes.

## Authentication Notes

Bullhorn REST authentication usually has these steps:

1. Use `loginInfo` with the API username to find the correct data-center-specific URLs.
2. Use the Bullhorn OAuth authorization endpoint to get an authorization code.
3. Exchange the authorization code for an access token and refresh token.
4. Call the Bullhorn REST login endpoint with the access token.
5. Use the returned REST URL and `BhRestToken` for REST API calls.

Tokens and secrets are sensitive. They should live in the account manager's local environment or a secure
secret manager, not in this repo.

## Safety Rules

- Codex may prepare Bullhorn searches, summaries, notes, and update drafts.
- Codex should not write to Bullhorn without explicit approval immediately before the action.
- Codex should not delete, merge, or bulk-edit Bullhorn records.
- Codex should not infer protected characteristics or fill missing candidate facts.
- Candidate data should be minimized before use.
- Full resumes, private email threads, compensation history, and token values should not be pasted
  into Codex unless truly necessary.

## Useful Bullhorn Tasks

- Search for a candidate by record ID, name, email, or role context
- Turn account-manager notes into a Bullhorn note draft
- Prepare a candidate status update for review
- Draft a job submission note
- Prepare a task or follow-up reminder
- Summarize a job, placement, or contact record into next actions
- Compare a short candidate summary against a job requirement without ranking on protected traits

## Setup Notes

Final Bullhorn API setup needs account-specific credentials and permission checks. The account-manager
handoff lives in:

- `recruiter-workspace/to-dos/bullhorn-final-setup.md`

## Official References

- Bullhorn REST API getting started:
  <https://bullhorn.github.io/Getting-Started-with-REST/>
- Bullhorn OAuth authorization:
  <https://bullhorn.github.io/docs/oauth>
- Bullhorn REST API reference:
  <https://bullhorn.github.io/rest-api-docs/index.html>
- Bullhorn authentication help article:
  <https://help.bullhorn.com/article/How-To-Authenticate-With-the-Bullhorn-REST-API>
