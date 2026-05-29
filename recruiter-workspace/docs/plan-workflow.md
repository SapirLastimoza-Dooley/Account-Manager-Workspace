# Plan Workflow

Use this workflow for almost every meaningful recruiting task.

## How It Works

1. The recruiter asks Codex to create a plan.
2. Codex chooses the best agent from `recruiter-workspace/agents/`.
3. Codex creates a new Markdown file in `recruiter-workspace/plans/active/`.
4. The recruiter reviews the plan and edits or approves it.
5. Codex implements the approved plan.
6. Codex updates the plan with progress, decisions, and completion notes.
7. Codex moves the finished plan to `recruiter-workspace/plans/completed/`.
8. Codex runs `npm run check`.
9. Codex summarizes the final output in plain English.
10. Codex asks the recruiter to review and commit the changes if everything looks good.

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

Codex should not implement a draft plan until the recruiter explicitly approves it.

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

## Final Summary

After a plan is completed, Codex should give a short, easy-to-read summary that includes:

- What changed
- Which plan was completed
- Whether checks passed
- Anything the recruiter should review closely
- A direct reminder to review and commit the changes if everything looks good

Use plain English. Avoid technical detail unless it affects the recruiter.
