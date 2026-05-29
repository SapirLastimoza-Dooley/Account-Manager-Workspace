# To-Do Handoff

Created: 2026-05-29

Related Plan: `recruiter-workspace/plans/completed/2026-05-29-microsoft-teams-integration.md`

## Why This Exists

Microsoft Teams setup depends on the account manager's Microsoft 365 account, Teams license, Microsoft
Graph app registration, admin consent rules, approved permissions, and whether Teams actions should
stay draft-only. Codex added the safe workflow files, but account-specific setup still needs the
account manager or Microsoft 365 admin to finish.

## To-Dos

- [ ] Confirm whether Teams is connected to a Microsoft 365 work or school account.
- [ ] Confirm which Teams workflow is in scope first: message drafts, channel update drafts,
      Teams meeting prep, meeting creation, or collaboration notes.
- [ ] Confirm whether Codex should stay draft-only for now.
- [ ] Confirm which people, chats, channels, teams, and meetings are approved for Codex-assisted
      work.
- [ ] Confirm who is allowed to approve Teams message sending, channel posting, meeting creation,
      meeting updates, and any membership changes.
- [ ] If API work is needed, create or identify the Microsoft Graph app, configure delegated user
      access, and request only the smallest useful permissions.
- [ ] Use `User.Read` for sign-in if API access is needed.
- [ ] Use `OnlineMeetings.ReadWrite` only if reviewed Teams online meeting creation is approved.
- [ ] Use `ChatMessage.Send` only if reviewed Teams chat sending is approved.
- [ ] Use `ChannelMessage.Send` only if reviewed Teams channel posting is approved.
- [ ] Use `offline_access` only if the chosen tool needs persistent sign-in.
- [ ] Do not store client secrets, OAuth tokens, tenant IDs, chat IDs, channel IDs, meeting links,
      Teams exports, or credentials in Git.
- [ ] Store Microsoft OAuth client secrets, refresh tokens, access tokens, Teams exports, and
      connected-system secrets somewhere secure outside this repository.
- [ ] Share only non-secret setup details with Codex, such as which workflow is approved and
      whether sending, posting, or meeting creation is allowed after review.

## What Codex Already Did

- Added a Teams assistant agent.
- Added a Microsoft Teams integration guide.
- Added templates for Teams message drafts, meeting prep, and collaboration notes.
- Updated workspace validation so Teams workflow files are checked.

## What The Recruiter Needs To Decide

- Should Teams work stay draft-only for now?
- Which workflow matters first: message drafts, channel updates, meeting prep, meeting creation,
  collaboration notes, or follow-up summaries?
- Who can approve Microsoft Graph API access and tenant consent setup?
- Which Teams chats, channels, and meetings are safe to use with Codex?
- Should Teams notes eventually flow into Bullhorn, LinkedIn, Outlook, SourceWhale, or Google
  Drive workflows?

## Helpful Context

Microsoft Teams API work uses Microsoft Graph, delegated access, tenant consent, Teams resources,
chatMessage resources, channel resources, and online meetings. Start with draft-only work or the
smallest useful permission set. Avoid broad group, directory, admin, or migration permissions unless
the account manager and Microsoft 365 admin approve that need.

Useful references:

- <https://learn.microsoft.com/en-us/graph/api/resources/teams-api-overview?view=graph-rest-1.0>
- <https://learn.microsoft.com/en-us/graph/api/application-post-onlinemeetings?view=graph-rest-1.0>
- <https://learn.microsoft.com/en-us/graph/api/chat-post-messages?view=graph-rest-1.0>
- <https://learn.microsoft.com/en-us/graph/api/channel-post-messages?view=graph-rest-1.0>
- <https://learn.microsoft.com/en-us/graph/permissions-reference?view=graph-rest-1.0>

## When This Is Done

The handoff is complete when the account manager has confirmed the Teams workflow, decided whether Codex
should stay draft-only, stored any credentials securely outside Git, confirmed which chats,
channels, and meetings are in scope, and confirmed which approved Teams actions Codex may prepare
for review.
