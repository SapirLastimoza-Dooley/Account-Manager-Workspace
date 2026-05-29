# Outlook Final Setup To-Dos

Complete these steps on the account manager's Mac after this repo is cloned there.

## 1. Confirm Account Type

- [ ] Confirm whether the Outlook account is a Microsoft 365 work account or a personal Outlook
      account.
- [ ] If it is a work account, confirm whether her company requires IT/admin approval for app
      permissions.

## 2. Create Or Approve A Microsoft Graph App

- [ ] Sign in to Microsoft Entra admin center or ask IT to do it.
- [ ] Create an app registration for this local account-management and recruiting workspace.
- [ ] Configure it for delegated user access.
- [ ] Add only the permissions she needs: - `User.Read` - `Mail.Send`, if sending email through Outlook will be enabled - `Calendars.ReadWrite`, if creating or editing calendar events will be enabled - `offline_access`, only if the chosen tool needs persistent sign-in
- [ ] Grant user or admin consent as required by the account.

## 3. Connect Codex To Outlook

- [ ] Install or enable the Outlook/Microsoft Graph connector available in her Codex environment,
      if one is available.
- [ ] If Codex asks for credentials or consent, sign in with her Outlook account.
- [ ] Do not store client secrets or access tokens in this repo.

## 4. Test Safely

- [ ] Ask Codex: "Use the Outlook assistant agent to draft a test email, but do not send it."
- [ ] Confirm Codex produces a draft only.
- [ ] Ask Codex: "Prepare a calendar event draft, but do not create it."
- [ ] Confirm Codex asks before taking any Outlook action.

## 5. Daily Use Reminder

- [ ] Review every email before sending.
- [ ] Review every calendar event before creating or updating it.
- [ ] Do not paste full resumes or private email threads unless truly necessary.
- [ ] Ask Codex to summarize what changed before committing repo changes.
