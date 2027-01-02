# CampusLynx Student Portal

A standalone, desktop-first UI demo. This public repository contains the Home, Password and Dashboard Pages and the Student Grade Card Subsection. It has no connection to a university service. All student details, credits and academic records are fictional.

## Run locally

Use Node.js 24 and npm. From the repository root, run `npm ci`, then `npm run dev`. Open the local URL printed by Vite. Use `npm run build` to type-check and build, then `npm run preview` to serve the build locally.

1. On the Home Page, leave Student selected and enter the fictional demo student ID `241B629`. Select **Continue to demo** or press Enter. The sample challenge is for display only.
2. On the Password Page, enter the public sample `CampusLynx-Demo`. Select **Access demo** or press Enter. Never use a real password. Back returns to Home.
3. On the Dashboard, expand multiple Sections and scroll the sidebar independently. The selected Student Grade Card Subsection has a full-width blue highlight. Unavailable Subsections show **Error** and **Not registered** without changing the selection.
4. Open the profile dropdown beside the avatar. **Secret Question** and **Change Password** show the same notification. **Logout** ends the demo session. Press Escape to dismiss the dropdown and return focus to the profile button.

Entry and Grade Card processing share one overlay with eight fading dots and the caption **Processing... Please Wait...**. While it is visible, the form, sidebar and toolbar cannot receive input. Reduced motion keeps the indicator and welcome text stationary.

Both fields start empty. Validation runs in the browser and the passphrase clears after each attempt. Anyone can use the public samples. This demonstration provides no access to university accounts.

## Demo session

- The session ends after 15 minutes of inactivity, on Logout or when the tab closes normally. Keyboard, pointer, touch and wheel input renew the deadline. Automatic animations and focus changes do not.
- Refreshing an active tab restores the protected route and keeps the existing deadline. Temporary form values, open menus and loaded results are not saved.
- The only stored demo value is the last activity timestamp in `sessionStorage`. When storage is blocked, the session works in memory until refresh. Browsers that restore previously closed tabs may restore their storage too. An expired timestamp always returns to Home.
- Logout clears the session immediately. Inactivity also shows **Session expired** and **Please sign in again.**

## Student Grade Card

From **View My Dashboard**, open **Examination Detail → Student Grade Card**. The form displays the signed-in student's name. Use the search button beside **Semester Code** to open **Select Exam Code**.

- The Global filter searches both registration codes and descriptions, ignoring case. Clear it to restore all five options.
- Click a row or use the arrow keys and Enter to choose it. Escape keeps the previous selection and results. Focus returns to the search button.
- Select `2026ODDSEM` and choose **Show Student Grade Card** to display ten sample records. The six visible columns omit the Minor Subject field. The green legend remains below the table.
- Changing the semester clears old results. The other four codes are selectable and show **Error** with **Not registered** on submission.
- Only page 1 is available. First and Previous are disabled. Page 2, Next, Last and Print Report show the same alert and leave the loaded rows intact. No report is generated.

## Structure

- `src/App.tsx` controls hash routes, entry transitions and protected views. `src/demoSession.ts` handles session storage and inactivity.
- `src/data/student.ts` supplies the demo identity, semester and credit counters. `src/data/navigation.ts` defines the ordered Sections and Subsections.
- `src/data/gradeCard.ts` holds the five semester options and the fictional subject records for `2026ODDSEM`.
- `src/pages/` contains the entry Pages, Dashboard and Grade Card. `src/components/` holds the layout, sidebar, loading overlay and notification card.
- `src/assets/` holds the bundled images, including the original campus WebP shared by the Home and Password Pages. Roboto and icons are bundled locally. Keep the visible LOCAL DEMO label.

## Solo workflow

- Start with the tracked filenames, instructions, manifest and local logbook header and last five lines if present. Confirm affected paths before opening implementation files. Confirm the plan, totals and any scope changes.
- The assistant drafts issues. The owner posts them. Work on one issue, branch and PR at a time. After the issue exists, the assistant creates the agreed branch, commits the approved steps and pushes for review. The owner reviews the commits, opens the PR from the assistant's draft and merges.
- Work one step at a time. Before each change, commit or push, ask “Who does this, you or me? Patch or direct edit?” Each answer covers one change. Run `git apply --check` before sharing or applying a patch. Mark an unchecked patch unverified.
- Keep the reference pack outside the repository. Print one log entry per reply. Write `LOGBOOK.md` only on request and exclude it in `.git/info/exclude`. Never force-add a logbook. Before pushing, verify that `git ls-files LOGBOOK.md logbook/` prints nothing.
- Run one build and smoke check at issue end. If needed, agree on the correction and rerun once. Record results and visual differences in the PR draft with the change, rationale, commits and closing issue reference. Wait for merge confirmation before syncing `main` and starting the next issue.

## Phase 1 smoke check

At 1669 × 1010 compare the three Pages with the supplied references. Check Back, browser history, processing, dropdown dismissal and Logout. Count seven Sections and 21 Subsections. Check simultaneous expansion, scrolling, hover and active states. Trigger an unavailable action twice and verify one expiring alert without losing navigation state. Check unknown routes, the console and network traffic.

## Phase 2 smoke check

Run the build and the Phase 1 checks above. At 1669 × 1010 compare the initial form, picker and loaded results against views 04–06.

1. Expand two Sections and scroll to Student Grade Card. Check the active destination, read-only name and required empty code. Submit without selecting a semester.
2. Filter by code and description, clear the filter, then select by mouse and keyboard. Check Tab, Shift+Tab, Escape and focus restoration.
3. Submit `2026ODDSEM`. Check the processing overlay, ten rows, six columns, exact values, legend and pagination. Cancel the picker and reselect the same code to verify the rows persist.
4. Try each unsupported semester. Check that stale results clear on change and a single red alert appears on submission. Load the supported semester again.
5. Try Page 2, Next, Last, Print Report, an unavailable Subsection and a profile action. Check the route, selection, results and scroll position. Repeated attempts refresh one expiring alert.
6. Check Dashboard, browser history, unknown route recovery and Logout. Confirm no external requests or console errors.

## Phase 3 issue A smoke check

1. At 1669 × 1010 compare both entry Pages with the saved views. Verify the photograph under the project base path, the panel widths at each breakpoint and the full-width form on small screens.
2. Submit empty and incorrect fictional values, then the public samples by keyboard and by button. Check focus, passphrase clearing, Back, Parent, Forgot Password, the processing overlay and the success notification.
3. Refresh the Dashboard and Student Grade Card during an active session and near expiry. Verify the stored timestamp stays unchanged on refresh and an expired or malformed value cannot open a protected route.
4. Use a controlled clock to verify the 15-minute boundary, activity renewal, background return and expiry with an open dialog or pending action. Confirm one expiry notice and no remaining protected content.
5. Test manual Logout, browser history, direct protected URLs, blocked storage, normal tab closure and tab restoration separately. Check that no entry values appear in storage, logs or requests.

## Phase 3 issue B smoke check

1. At 1669 × 1010 and default zoom, verify the 300px sidebar and 64px toolbar. Collapse and restore the sidebar. Expand all seven Sections, count 21 Subsections and check long labels for overlap.
2. Open Student Grade Card. Check the full-width selection, separate hover colour and visible keyboard focus. Scroll and expand another Section. Verify that unavailable actions preserve the route, active row, scroll position and loaded results.
3. Check the uppercase display name and three profile icons. Test outside click, Escape, keyboard navigation, both unavailable actions and Logout.
4. Check the shared overlay during both entry steps and Grade Card loading. Try repeated submission, pointer and keyboard input. Use browser Back during processing and simulate expiry during Grade Card loading. Confirm that no pending action restores a cancelled view.
5. Repeat with reduced motion enabled. Check the browser console and network log for errors and external requests.
