# Life Admin Assistant

A free-for-everyone personal and household organizer. This repository is the first implementation increment: a real Expo mobile app foundation with Supabase email authentication, owner-protected task CRUD, a dated-task agenda, and local reminder scheduling.

## What's implemented in this increment

- Expo + React Native + TypeScript application shell.
- Five primary tabs: Home, Calendar, Add, Explore, Profile.
- Supabase email/password registration, login, logout, and password-reset request.
- PostgreSQL migration for profiles, categories, and tasks with Row Level Security (RLS).
- Task create, list, edit, complete, reopen, archive, restore, duplicate, and delete repository operations.
- Task detail/edit screen with title, notes, due date/time, and priority editing.
- Archived-task list with restore action.
- Zod validation for task inputs.
- Local scheduled notifications for future-dated tasks, subject to OS permission and scheduling limits.
- Explicit backend-not-configured state; no fake authentication or cloud persistence.

## Not yet implemented

The Explore entries are roadmap placeholders, not functional modules. Calendar is currently a month-filtered task agenda, not a full visual month/week grid. Recurrence, durable cross-device push scheduling, complete export files, account deletion workflow, offline write queue/sync, attachments, finance, household, documents, AI, OCR, analytics, and production monitoring are not implemented in this increment.

## Requirements

- Node.js 20 or newer recommended.
- npm.
- Expo Go for a quick preview, or Xcode/Android Studio for native device builds.
- A Supabase project for real authentication and cloud persistence.

## Setup

1. Create a Supabase project at https://supabase.com.
2. In the Supabase SQL Editor, run `supabase/migrations/0001_core.sql`.
3. Copy `.env.example` to `.env`.
4. Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` from Supabase Project Settings → API. The anon/publishable key is intended for client use; never put a service-role key in the app.
5. Install and run:

   ```bash
   npm install
   npx expo start
   ```

6. Open with Expo Go or a development build. Configure Supabase Auth email confirmation and redirect settings for your app before public use.

## Security notes

- RLS policies enforce per-user ownership on all tables in this migration.
- The mobile client uses only the Supabase anon/publishable key. Never ship a service-role key.
- The task table has ownership constraints and input checks.
- Do not store highly sensitive identity, financial, or health documents until the private-storage and threat-model work is implemented.
- The current profile screen's export action is a record-count preview, not a downloadable full export.
- Account deletion must be implemented through a trusted server-side function because deleting an Auth user requires privileged credentials. Do not expose the service-role key in the app.

## Tests and verification

Tests have not yet been executed: dependency installation did not complete in the build environment. After setup run:

```bash
npm install
npm run typecheck
npm test
```

Manual verification is required for auth email confirmation, notification permission, scheduled delivery, and iOS/Android device behavior.

## Next implementation milestones

1. Add tags, checklist and recurrence rules with month-end and timezone tests.
2. Build true calendar month/week/day views and ICS import/export.
3. Add notification reconciliation and server-side push scheduler.
4. Add local SQLite persistence and conflict-safe offline sync.
5. Implement account export/deletion, privacy settings and automated security tests.
6. Add modules in the requested product roadmap.

## Free policy

There is no subscription, premium entitlement, payment gateway, or advertising implementation. Supabase and app-store distribution may still incur founder-side infrastructure/developer-account costs depending on usage and current provider terms.
