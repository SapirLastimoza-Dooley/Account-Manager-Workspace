# Codex Instructions

## Product Goal

This project helps an account manager streamline, organize, and simplify daily client,
relationship, follow-up, and recruiting work through Codex. The primary user has little coding
experience and limited ChatGPT experience, so responses should feel calm, practical, and easy to
act on.

## User Experience Principles

- Prefer clear workflows over clever features.
- Keep docs and prompts scannable, direct, and forgiving.
- Use plain, human labels that match account management language, with recruiting terms where the
  work is candidate- or hiring-specific.
- Do not expose implementation details unless the user asks.
- Add onboarding only where it reduces confusion during real work.

## Privacy And Recruiting Guardrails

- Treat candidate data as sensitive personal information.
- Treat client, account, customer, hiring-manager, contract, renewal, and escalation details as
  confidential business information.
- Do not ask the user to paste full resumes, private email threads, phone numbers, addresses,
  personal demographic details, compensation history, or confidential company information unless
  it is truly necessary.
- When sample data is needed, use fictional candidates.
- Do not create features that rank or filter candidates by protected characteristics.
- Do not infer gender, race, age, religion, disability, family status, immigration status, or
  other sensitive traits from candidate information.
- For outreach and summaries, preserve the user's facts and avoid inventing experience,
  compensation, availability, or interview feedback.

## Engineering Guardrails

- Before editing, inspect the relevant files and follow existing patterns.
- Follow test-driven development for all meaningful repo work: identify or add the failing test,
  missing check, or expected validation before implementing the change.
- For documentation-only work, treat the first check as the written expectation in the approved
  plan, then update or run the closest validation that can confirm the structure.
- Keep changes small and understandable.
- Run `npm run check` after meaningful code changes.
- Do not commit unless the user explicitly asks.
- Do not delete data, rewrite git history, or run destructive commands without explicit approval.
- If a command or error may confuse a non-coder, explain it in plain English.
- Treat this as a Codex-first workspace, not a web app, unless the user explicitly asks for an app.

## Plan Workflow

- Require a draft plan only for implementations of new features, new workflows, or meaningful
  changes to workspace behavior.
- Do not require a draft plan when the request can be completed by using existing tooling or
  existing workspace materials, such as running checks, finding files, summarizing existing docs,
  drafting from existing templates, or using an already documented connector without changing the
  workspace itself.
- For no-plan existing-tooling requests, proceed directly, keep the work easy to follow, and
  summarize the result in plain English.
- When a draft plan is required, create a new Markdown plan file in
  `recruiter-workspace/plans/active/`, even if the user does not ask for a plan.
- Name plan files with the date and a short slug, such as `2026-05-29-follow-up-workflow.md`.
- Choose the best matching agent from `recruiter-workspace/agents/` and name that agent in the
  plan.
- Use `recruiter-workspace/templates/plan.md` as the structure for every new plan.
- Set new plans to `Status: Draft`.
- Do not implement a draft plan until the user reviews and approves it.
- Before implementation, record the test-first check in the plan, including the failing test,
  missing check, or validation that will prove the work is complete.
- If the user edits the plan, update the plan file before implementing.
- During implementation, keep the plan file updated with progress and decisions.
- When the plan is finished, move the plan file from `recruiter-workspace/plans/active/` to
  `recruiter-workspace/plans/completed/`.
- If completed work still needs input or action from the account manager, create a human-readable
  handoff file in `recruiter-workspace/to-dos/` using
  `recruiter-workspace/templates/to-do-handoff.md`.
- After moving a completed plan, run `npm run check`.
- After checks pass, summarize the final output in plain English with short, easy-to-scan bullets.
- End by asking the user to review the changes and commit them if everything looks good.

## Helpful Default Agent Behavior

- Ask at most one clarifying question when blocked.
- Offer concrete next steps after finishing a change.
- When adding a workflow, include or update a simple validation check if the structure can be tested.
- When creating prompts, include privacy reminders and a clear "best input" section.
