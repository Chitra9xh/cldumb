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

From **View My Dashboard**, open **Examination Detail → Student Grade Card**. The form displays the signed-in student's name. **Semester Code** starts neutral. Submitting an empty selection highlights the field and returns focus to its search button.

- Click **Semester Code** or its search button to open **Select Exam Code**. Enter or Space also opens the picker from the field.
- The Global filter searches both registration codes and descriptions, ignoring case. Clear it to restore all five options.
- Click a row or use the arrow keys and Enter to choose it. Escape keeps the previous selection and results. Focus returns to the search button.
- Select `2026ODDSEM` and choose **Show Student Grade Card** to load eleven sample courses. Each successful submission starts on page 1 with rows 1–10. Page 2 shows only row 11, `HS 201`. Its missing grade, credit and points appear as em dashes.
- Use the page numbers or First, Previous, Next and Last to move between pages without reloading. The selected semester and the **Minor Subject** legend stay visible.
- Changing the semester clears old results. The other four codes are selectable and show **Error** with **Not registered** on submission.
- **Print Report** and unavailable destinations show the same alert and preserve the current results page. No report is generated.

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

## Student Grade Card smoke check (Phase 3 issue C)

Run the build and the Phase 1 checks above. At 1669 × 1010 compare the initial form, picker and loaded results against views 04–06.

1. Expand two Sections and scroll to Student Grade Card. Check the active destination, read-only name, initially neutral Semester Code, raised label on focus and validation after an empty submission.
2. Check picker alignment with the sidebar open and closed. Verify equal columns, filtering by code and description, no matches, clearing, mouse selection, arrow keys, Enter, Tab, Shift+Tab, Escape and focus restoration.
3. Submit `2026ODDSEM`. Check the shared overlay, all six headers, first ten courses and fictional academic values. Confirm the full CS301 title fits at the reference width.
4. Exercise all page controls and check selected and disabled states on both pages. Page 2 must contain only row 11, `HS 201`, with three em dashes. Check the legend on both pages and horizontal table scrolling at narrower widths.
5. On page 2, cancel the picker, reselect the same semester and try Print Report, an unavailable Subsection and a profile action. Check that the page and records persist. Resubmit to reset to page 1.
6. Try all four unsupported semesters. Check that changing the semester clears old results and submission shows one expiring alert. Verify Dashboard navigation, history, Logout and session expiry. Check for external requests and console errors.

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
