# To-Do Handoff

Created: 2026-05-29

Related Plan: `recruiter-workspace/plans/completed/2026-05-29-bullhorn-integration.md`

## Why This Exists

Bullhorn API access depends on the account manager's Bullhorn account, REST API credentials, data center,
and permission settings. Codex added the safe workflow files, but the account-specific setup still
needs the account manager or Bullhorn admin to finish.

## To-Dos

- [ ] Confirm the Bullhorn account has REST API access.
- [ ] Request or locate the Bullhorn REST API client ID and client secret from Bullhorn Support.
- [ ] Confirm the API username that should be used for Codex-assisted work.
- [ ] Confirm whether the first version should be read-only or allow reviewed updates.
- [ ] Store the client secret and token values somewhere secure outside this repository.
- [ ] Do not store client secrets, access tokens, refresh tokens, or `BhRestToken` values in Git.
- [ ] Share only non-secret setup details with Codex, such as data center, object types, and whether
      write actions are allowed after review.

## What Codex Already Did

- Added a Bullhorn assistant agent.
- Added a Bullhorn integration guide.
- Added templates for candidate notes and reviewed record updates.
- Updated workspace validation so Bullhorn workflow files are checked.

## What The Recruiter Needs To Decide

- Should Bullhorn work stay read-only for now?
- Which Bullhorn objects matter first: candidates, jobs, submissions, notes, tasks, placements, or
  contacts?
- Who can approve Bullhorn API credentials and permissions?

## Helpful Context

Bullhorn uses OAuth 2.0 for REST API access. A working setup needs Bullhorn REST API credentials,
the correct data-center-specific OAuth and REST URLs, and a REST login step that returns a
`BhRestToken`.

Official references:

- <https://bullhorn.github.io/Getting-Started-with-REST/>
- <https://bullhorn.github.io/docs/oauth>
- <https://bullhorn.github.io/rest-api-docs/index.html>
- <https://help.bullhorn.com/article/How-To-Authenticate-With-the-Bullhorn-REST-API>

## When This Is Done

The handoff is complete when the account manager has confirmed REST API access, stored credentials
securely outside Git, and decided whether Codex-assisted Bullhorn work is read-only or can make
reviewed updates.
