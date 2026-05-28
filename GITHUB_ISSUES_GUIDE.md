# GitHub Issues Guide (for Humans + AI Dev Agents)

This document defines the **minimum discipline** for using GitHub Issues to track work in this repository. It is written to be **objective and repeatable**, so it can be used as the first instruction in every new dev chat.

## Goals

- **Single source of truth** for planned work, progress, and decisions.
- **Traceability** from idea → issue → commits/PRs → release/milestone.
- **Reliable milestones** that reflect what is actually done vs. pending.

## Definitions

- **Issue**: A unit of work with a clear outcome (feature, bug, chore, refactor, research).
- **Milestone**: A timeboxed or versioned bundle of issues (e.g. `MVP`, `v0.1`, `May 2026`).
- **PR (Pull Request)**: The code change that implements an issue.
- **DoD (Definition of Done)**: The checklist that must be true to close an issue.

## Core Rules (non-negotiable)

- **No work without an issue**:
  - If work will take more than a trivial change, create an issue first.
  - If the work was discovered during another task, create a follow-up issue before ending the session.
- **Exactly one primary issue per PR**:
  - A PR may reference multiple issues, but it must have **one** primary issue it closes.
- **Issues must be actionable**:
  - Every open issue must have an owner (assignee), a clear outcome, and an up-to-date status.
- **Milestones are kept current**:
  - Every issue that contributes to a release/phase must be in a milestone.
  - If an issue slips, move it to the next milestone instead of silently leaving it behind.

## When to Create an Issue

Create an issue when any of the following is true:

- The work changes behavior, UI, APIs, data model, deployment, or config.
- The work introduces or changes dependencies.
- The work requires decisions or exploration (use a **Research** issue type).
- The work will take more than ~30 minutes, or spans multiple files/steps.

Do **not** create an issue for:

- Tiny formatting-only changes
- Fixing typos in documentation (unless you’re tracking docs as a milestone deliverable)

## Issue Types (choose one)

Use the issue title prefix (or labels, if you already have a label system):

- **Feature**: New user-facing or system capability
- **Bug**: Something broken or incorrect
- **Chore**: Maintenance (deps, config, tooling)
- **Refactor**: Internal change with no behavior change (except performance/maintainability)
- **Research**: Investigation with explicit deliverables (findings + recommendation)

## Issue Title Format

Use clear, searchable titles:

- **Good**: `Bug: Contact form email not sent on submit`
- **Good**: `Feature: Add service area section to homepage`
- **Good**: `Chore: Configure CI lint + test workflow`
- **Bad**: `Fix stuff`
- **Bad**: `Update`

## Issue Body Template (required sections)

Copy/paste the following into each new issue and fill it in:

```md
## Goal
What outcome should exist when this issue is done?

## Scope
- In scope:
- Out of scope:

## Acceptance criteria
- [ ] Observable behavior(s) that must be true

## Implementation notes (optional)
Constraints, pointers, links, or decisions.

## Dependencies / blockers (optional)
Links to other issues/PRs, external constraints.

## Test plan
- [ ] How to verify locally / in staging / in production

## Definition of Done (DoD)
- [ ] Acceptance criteria met
- [ ] Tests added/updated as needed
- [ ] Docs updated as needed
- [ ] PR merged and linked
```

## Labels (recommended minimal set)

If you use labels, keep them consistent and limited:

- **Type**: `type:feature`, `type:bug`, `type:chore`, `type:refactor`, `type:research`
- **Priority**: `p0`, `p1`, `p2`, `p3`
- **Status**: `status:blocked`, `status:ready`, `status:in-progress`, `status:needs-review`
- **Area** (optional): `area:frontend`, `area:backend`, `area:infra`, `area:docs`

If labels do not exist yet, you can still follow the workflow using title prefixes and milestones.

## Milestones (how to use them)

- Every issue that is part of a release/phase must belong to **one** milestone.
- Milestones should have:
  - **Name**: `MVP`, `v0.1`, `v1.0`, or `YYYY-MM` (pick one convention and stick to it)
  - **Description**: 2–5 bullet goals
  - **Due date** (optional but recommended)
- When scope changes:
  - **Split** issues that grew too large.
  - **Move** issues that won’t land in time to the next milestone.

## Updating Issues During Work (required)

When starting work:

- **Assign** the issue (or state who is working on it).
- Add a short **status comment**:
  - What you’re doing now
  - What’s next
  - Any risk/blocker

During work:

- Keep the issue body current if scope changes.
- Add progress comments only when there is meaningful change (avoid noise).

When blocked:

- Add `status:blocked` (or note “BLOCKED” in a comment).
- Specify:
  - What is blocked
  - What is needed to unblock
  - Who/what you’re waiting on

## Linking PRs and Commits

In PR descriptions and/or commit messages, reference the issue:

- Use GitHub keywords to auto-close issues on merge:
  - `Fixes #123`
  - `Closes #123`
  - `Resolves #123`

Rules:

- A PR must link its **primary** issue using `Fixes #...`.
- If a PR partially addresses an issue, use `Refs #...` and do **not** close the issue.
- Prefer squashing or clean commit history, but keep references intact.

## Closing Issues

Close an issue only when:

- All acceptance criteria are met
- The PR is merged (or the change is released, if that is your policy)
- The test plan has been executed (and results noted if non-trivial)

If you close without a PR (rare), add a final comment that includes:

- What changed
- Where it was changed (commit hash or file references)
- How it was verified

## Splitting Work (keeping issues small)

If an issue becomes too large, split it when any of these happen:

- It spans multiple independent outcomes
- It exceeds ~1–2 days of work
- It introduces multiple risks/unknowns

How to split:

- Create new issues for each sub-outcome
- Move acceptance criteria to the new issues
- Keep the original as an “epic-like” tracker (or close it and replace with smaller issues)

## “Start of Chat” Checklist for AI Dev Agents

At the start of every new chat/session, the agent must:

- Identify the **active issue(s)** being worked on.
- If none exists, **create one** before making non-trivial changes.
- Ensure the issue has:
  - **Goal**
  - **Acceptance criteria**
  - **Test plan**
  - **Milestone** (if part of a planned deliverable)
- Post a brief **plan comment** on the issue describing what will be done in this session.

## “End of Chat” Checklist for AI Dev Agents

Before ending a session, the agent must:

- Update the issue with:
  - What was completed
  - What remains
  - Any blockers/risks discovered
- Ensure PR(s) (if any) reference the issue using `Fixes #...`.
- If new work was discovered:
  - Create follow-up issue(s)
  - Add them to the correct milestone
  - Link them from the original issue (cross-reference)

## Quality Bar for Issues (quick rubric)

An issue is considered “good” if:

- Someone unfamiliar with the context can understand the goal in under 2 minutes
- Success is measurable via acceptance criteria
- It is in the correct milestone (or explicitly “Not scheduled”)
- It has a test plan appropriate to the change

