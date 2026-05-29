# Outlook Integration

This workspace is designed to use Outlook through Codex with a review-first workflow. The goal is
to help draft, organize, and prepare account-management and recruiting communications while keeping
the account manager in
control.

## Recommended Approach

Use Microsoft Graph with delegated user access. That means Outlook actions happen as the signed-in
account manager, not as a background service with broad mailbox access.

Start with the smallest useful permission set:

- `User.Read` for sign-in
- `Mail.Send` only if Codex will help prepare messages for sending
- `Calendars.ReadWrite` only if Codex will help create or edit calendar events
- `offline_access` only if a tool needs to stay signed in between sessions

## Safety Rules

- Codex may draft email text, but the account manager should review before sending.
- Codex should not send email without explicit approval right before sending.
- Codex should not create or modify calendar events without explicit approval.
- Codex should not delete, archive, forward, or bulk-edit mailbox items.
- Candidate data should be summarized before use.
- Private threads and full resumes should not be pasted into Codex unless truly necessary.

## Useful Outlook Tasks

- Draft candidate outreach
- Draft hiring manager follow-ups
- Prepare interview scheduling emails
- Prepare calendar invite titles, attendees, and descriptions
- Summarize a short email into a next action
- Turn an email into a candidate note or follow-up plan

## Setup Notes

Microsoft Graph requires an app registration and user consent before a local tool can access
Outlook. Final setup steps live in:

- `recruiter-workspace/to-dos/outlook-final-setup.md`

## Official References

- Microsoft Graph authentication overview:
  <https://learn.microsoft.com/en-us/graph/auth/>
- Microsoft Graph JavaScript user authentication tutorial:
  <https://learn.microsoft.com/en-us/graph/tutorials/javascript-authentication>
- Microsoft Graph `sendMail` API:
  <https://learn.microsoft.com/graph/api/user-sendmail?view=graph-rest-1.0>
- Microsoft Graph create calendar event API:
  <https://learn.microsoft.com/en-us/graph/api/calendar-post-events?view=graph-rest-1.0>
