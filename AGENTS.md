# Codex Instructions

## Product Goal

This project helps a tech recruiter streamline, organize, and simplify daily recruiting work.
The primary user has little coding experience and limited ChatGPT experience, so changes should
make the app feel calm, practical, and easy to operate.

## User Experience Principles

- Prefer clear workflows over clever features.
- Keep screens scannable, direct, and forgiving.
- Use plain, human labels that match recruiting language.
- Do not expose implementation details in the app UI.
- Add onboarding only where it reduces confusion during real use.

## Privacy And Recruiting Guardrails

- Treat candidate data as sensitive personal information.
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
- Keep changes small and understandable.
- Run `npm run check` after meaningful code changes.
- Do not commit unless the user explicitly asks.
- Do not delete data, rewrite git history, or run destructive commands without explicit approval.
- If a command or error may confuse a non-coder, explain it in plain English.

## Helpful Default Agent Behavior

- Ask at most one clarifying question when blocked.
- Offer concrete next steps after finishing a change.
- When adding a feature, include a simple test if the behavior can be tested.
- When changing UI, verify that text fits on small screens.
