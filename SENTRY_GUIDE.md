# Sentry Guide (Error Reporting & Feedback Loops)

Use Sentry to capture frontend errors, track releases, and create a tight feedback loop for fixes.

## 1) Create Sentry org + project

- Create an organization (name it after the business/repo).
- Create a project:
  - Platform: **JavaScript** (or **React**, depending on what Sentry offers in the UI)
  - Name: `montaza-klima-zenica` (or match your repo name)

## 2) Add the Sentry SDK (frontend)

In your Sentry project, follow “Install SDK” and note:
- **DSN**
- Recommended integrations (Browser tracing / Session Replay, if desired)

## 3) Configure environment variables

Store secrets outside git (local `.env`, CI/CD secrets, hosting provider env vars).

Suggested variables:
- `VITE_SENTRY_DSN`
- `VITE_APP_ENV` (e.g. `development`, `staging`, `production`)
- `VITE_APP_VERSION` (optional; can be commit hash or semver)

## 4) Initialize Sentry in the app

Initialize Sentry at the app entry (usually `src/main.tsx` / `src/index.tsx`) with:
- DSN from `VITE_SENTRY_DSN`
- `environment` from `VITE_APP_ENV`
- `release` from `VITE_APP_VERSION` (recommended for “what version broke”)

## 5) Verify it works (smoke test)

- Run locally with a test DSN and trigger a sample error (throw in a click handler).
- Confirm the event appears in Sentry.
- Confirm the event contains:
  - Correct environment
  - Correct release (if configured)
  - Useful stack trace + URL

## 6) Alerts & triage (feedback loop)

Set up:
- An alert rule for **new issues** and/or **spike in errors**
- Notification destination (email/Slack if available)

Triage basics:
- Always fix **top crashes** first (by user impact).
- Link fixes back to GitHub with issue references (e.g. “Fixes #123” in PRs).

## 7) Release tracking (recommended)

Decide one:
- **Semver** releases (e.g. `0.1.0`) or
- **Commit hash** releases (e.g. `git rev-parse --short HEAD`)

Make sure each deploy sets the same value into `VITE_APP_VERSION`.

