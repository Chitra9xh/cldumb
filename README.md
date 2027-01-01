# CampusLynx Student Portal

A standalone, desktop-first UI demo. This public repository contains a local simulation of three Pages. It has no connection to a university service. All names, identifiers and credits are fictional.

## Run locally

Use Node.js 24 and npm. From the repository root, run `npm ci`, then `npm run dev`. Open the local URL printed by Vite. Use `npm run build` to type-check and build, then `npm run preview` to serve the build locally.

1. On Home, leave Student selected. The ID and challenge are samples. Choose Login.
2. On the Password Page, use Back or Continue demo. The mask is fixed. No password is needed or accepted.
3. On the Dashboard, expand multiple Sections and scroll the sidebar. Unavailable Subsections show **Error** and **Not registered**. Use the profile menu to log out.

Student Grade Card is reserved for Phase 2. Do not add real credentials, personal records, live requests or deployment configuration.

## Structure

- `src/App.tsx` holds the hash routes and in-memory demo session.
- `src/data/student.ts` supplies the demo identity, semester and credit counters. `src/data/navigation.ts` defines the ordered Sections and Subsections.
- `src/pages/` contains the entry Pages and Dashboard. `src/components/` holds the layout, sidebar, loading overlay and notification card.
- `src/assets/` holds the five supplied images. Roboto and icons are bundled locally. Gradients stand in for missing backgrounds. The local label, fixed samples and demo continuation are intentional.

## Solo workflow

- Start with the tracked filenames, instructions, manifest and local logbook header and last five lines if present. Confirm affected paths before opening implementation files. Confirm the plan, totals and any scope changes.
- The assistant drafts issues. The owner posts them. Work on one issue, branch and PR at a time. After the issue exists, the assistant creates the agreed branch, commits the approved steps and pushes for review. The owner reviews the commits, opens the PR from the assistant's draft and merges.
- Work one step at a time. Before each change, commit or push, ask “Who does this, you or me? Patch or direct edit?” Each answer covers one change. Run `git apply --check` before sharing or applying a patch. Mark an unchecked patch unverified.
- Keep the reference pack outside the repository. Print one log entry per reply. Write `LOGBOOK.md` only on request and exclude it in `.git/info/exclude`. Never force-add a logbook. Before pushing, verify that `git ls-files LOGBOOK.md logbook/` prints nothing.
- Run one build and smoke check at issue end. If needed, agree on the correction and rerun once. Record results and visual differences in the PR draft with the change, rationale, commits and closing issue reference. Wait for merge confirmation before syncing `main` and starting the next issue.

## Phase 1 smoke check

At 1669 × 1010 compare the three Pages with the supplied references. Check Back, browser history, processing, dropdown dismissal and Logout. Count seven Sections and 21 Subsections. Check simultaneous expansion, scrolling, hover and active states. Trigger an unavailable action twice and verify one expiring alert without losing navigation state. Check unknown routes, the console and network traffic.
