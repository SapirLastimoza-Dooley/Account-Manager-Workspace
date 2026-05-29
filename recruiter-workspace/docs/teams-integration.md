# Microsoft Teams Integration

This workspace is designed to use Microsoft Teams through Codex with a review-first workflow. The
goal is to help prepare account-management and recruiting messages, meeting details, channel
updates, and collaboration notes while keeping the account manager in control of anything that
posts to Teams or changes a meeting.

## Recommended Approach

Start with draft-only Teams support before connecting any API:

- Prepare Teams message drafts for clients, candidates, hiring managers, sourcers, or recruiting
  partners.
- Prepare channel update drafts for approved recruiting channels.
- Prepare Teams meeting details, agendas, attendee lists, and follow-up notes.
- Summarize short account-manager-approved Teams notes into next actions.
- Confirm which Teams chats, channels, meetings, and workflows are in scope.
- Store credentials outside the repository.

If API access is needed, use Microsoft Graph with delegated user access where possible. That means
Teams actions happen as the signed-in account manager, not as a broad background service. Start with the
smallest useful permission set:

- `User.Read` for sign-in.
- `OnlineMeetings.ReadWrite` only if Codex will help create Teams online meetings.
- `ChatMessage.Send` only if Codex will help send reviewed chat messages.
- `ChannelMessage.Send` only if Codex will help post reviewed channel messages.
- `offline_access` only if the chosen tool needs to stay signed in between sessions.

Do not request broad Teams, group, directory, or migration permissions unless the account manager and her
Microsoft 365 admin approve a specific need.

## Access Notes

Microsoft Teams setup depends on the account and the workflow:

1. Draft-only Codex support does not need Microsoft credentials.
2. Real Teams API work needs a Microsoft Graph app, delegated user access, consent, and approved
   permissions.
3. Teams chat and channel message APIs are for messages people will read, not logging or bulk
   migration.
4. Creating online meetings through `POST /me/onlineMeetings` creates a standalone meeting that is
   not automatically added to the user's calendar. If the account manager needs a calendar-backed
   interview, use the Outlook calendar workflow instead.
5. Creating online meetings with delegated access is for Microsoft 365 work or school accounts;
   personal Microsoft accounts are not supported for that action.
6. OAuth client secrets, refresh tokens, access tokens, tenant IDs, chat IDs, channel IDs, meeting
   links, and exported Teams content should not be committed to this repo.

## Safety Rules

- Review before sending any Teams message or channel update.
- Codex may prepare Teams message drafts, channel update drafts, meeting details, agendas, notes,
  and follow-up summaries.
- Codex should not send Teams messages or post channel updates without explicit approval
  immediately before sending.
- Codex should not create, update, cancel, or delete Teams meetings without explicit approval.
- Codex should not add or remove chat, channel, or team members.
- Codex should not scrape Teams, bulk-export Teams data, or use Teams as a log file.
- Candidate data should be summarized before use.
- Do not include full resumes, private Teams threads, compensation history, private contact
  details, or confidential client information unless the account manager approves that exact use.
- Do not infer protected characteristics or fill missing candidate facts.
- Use fictional clients, candidates, and sample messages for testing unless the account manager approves a
  specific real-data workflow.

## Useful Teams Tasks

- Draft a Teams message to a hiring manager after a candidate screen.
- Draft a channel update about a role, intake change, or interview schedule.
- Prepare a Teams meeting agenda for a candidate screen, client sync, hiring manager sync, or debrief.
- Turn short Teams notes into a candidate note, follow-up plan, or Outlook draft.
- Prepare a reviewed follow-up message after an interview or debrief.
- Summarize approved Teams decisions into next actions without copying the whole thread.

## Setup Notes

Final Microsoft Teams setup depends on the account manager's Microsoft 365 account, Teams license,
Microsoft Graph app registration, admin consent rules, approved scopes, and whether Teams actions
should stay draft-only. The account-manager handoff lives in:

- `recruiter-workspace/to-dos/teams-final-setup.md`

## Official References

- Microsoft Graph Teams API overview:
  <https://learn.microsoft.com/en-us/graph/api/resources/teams-api-overview?view=graph-rest-1.0>
- Microsoft Graph create onlineMeeting API:
  <https://learn.microsoft.com/en-us/graph/api/application-post-onlinemeetings?view=graph-rest-1.0>
- Microsoft Graph send chat message API:
  <https://learn.microsoft.com/en-us/graph/api/chat-post-messages?view=graph-rest-1.0>
- Microsoft Graph send channel message API:
  <https://learn.microsoft.com/en-us/graph/api/channel-post-messages?view=graph-rest-1.0>
- Microsoft Graph permissions reference:
  <https://learn.microsoft.com/en-us/graph/permissions-reference?view=graph-rest-1.0>
