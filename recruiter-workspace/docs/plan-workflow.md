# Plan Workflow

Use this workflow when Codex will implement a new feature, create a new workflow, or make a
meaningful change to workspace behavior. The account manager does not need to remember to ask for a
plan when that kind of work is needed.

Do not require a draft plan when Codex is only using existing tooling or existing workspace
materials. Routine requests should stay lightweight.

## How It Works

1. The account manager asks Codex to implement a new feature or workflow.
2. Codex chooses the best agent from `recruiter-workspace/agents/`.
3. Codex creates a new Markdown file in `recruiter-workspace/plans/active/`.
4. The account manager reviews the plan and edits or approves it.
5. Codex records the test-first check that should fail or be missing before the change.
6. Codex implements the approved plan.
7. Codex updates the plan with progress, decisions, and completion notes.
8. Codex moves the finished plan to `recruiter-workspace/plans/completed/`.
9. If the work needs account-manager input or follow-up, Codex creates a handoff file in
   `recruiter-workspace/to-dos/`.
10. Codex runs `npm run check`.
11. Codex summarizes the final output in plain English.
12. Codex asks the account manager to review and commit the changes if everything looks good.

## When A Draft Plan Is Required

Create a draft plan for requests that add or change workspace capability, including:

- New features
- New prompts, templates, or agents
- New documented workflows
- Changes to validation, guardrails, or account-manager-facing instructions
- Meaningful repo changes that need a test-first check

## When Existing Tooling Is Enough

Do not create a draft plan for routine requests that can be handled with existing tooling or
existing workspace materials, including:

- Running checks or reading command output
- Finding, opening, or summarizing existing files
- Drafting from an existing template without changing the template
- Using an already documented connector or agent workflow
- Organizing information into an existing note, handoff, or summary format

For these requests, Codex should proceed directly, protect sensitive information, and summarize the
result in plain English.

## ChatGPT App Readability

Some Codex chats may start from the ChatGPT app instead of this local workspace thread. Every plan
should work as standalone Markdown so the reviewer can understand it without hunting through prior
messages.

Each plan should include a plain-English request summary near the top. Keep file paths, agent names,
approval needs, and checks readable as normal text, not only as local editor links or thread-only
context.

## Test-Driven Development

All meaningful repo work should follow test-driven development.

Before implementation, Codex should name the failing or missing check that proves the work is
needed. For code or validation changes, that usually means adding or running a test that fails
first. For documentation-only workflow changes, that means writing the expected behavior in the
approved plan first, then adding or running the closest validation that can confirm the structure.

Every completed plan should record:

- The test, check, or written expectation used before implementation
- Whether that check failed, was missing, or needed to be added
- The final `npm run check` result

## Automatic Draft Plans

Codex should create a plan for new feature or workflow implementation, even if the account manager
does not use the word "plan."

Examples:

- "Add a new prompt."
- "Set up Outlook."
- "Create a new follow-up workflow."
- "Change how plan approvals work."

## Plan File Naming

Use this format:

```text
YYYY-MM-DD-short-task-name.md
```

Examples:

- `2026-05-29-candidate-follow-up-system.md`
- `2026-05-29-outreach-refresh.md`
- `2026-05-29-screen-prep-template.md`

## Approval Rule

Codex should not implement a draft plan until the account manager explicitly approves it.

Approval can be simple:

```text
Looks good, implement it.
```

## Moving Finished Plans

When the work is done, move the plan file from:

```text
plans/active/
```

to:

```text
plans/completed/
```

Do not leave completed plans in the active folder.

## To-Do Handoffs

If the work ends with anything the account manager still needs to do, create a human-readable handoff
file in:

```text
recruiter-workspace/to-dos/
```

Use this format:

```text
YYYY-MM-DD-short-task-name.md
```

Use `recruiter-workspace/templates/to-do-handoff.md` as the structure. The handoff should be clear
enough that the account manager can complete the remaining steps without reading the implementation
details.

## Final Summary

After a plan is completed, Codex should give a short, easy-to-read summary that includes:

- What changed
- Which plan was completed
- Whether checks passed
- Anything the account manager should review closely
- A direct reminder to review and commit the changes if everything looks good

Use plain English. Avoid technical detail unless it affects the account manager.
