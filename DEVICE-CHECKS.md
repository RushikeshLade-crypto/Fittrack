# FitTrack verification

## Completed development checks

- Installed the exact lockfile in an empty folder with npm ci using Node 24.24 and npm 11.21.
- Passed strict TypeScript compilation.
- Passed 26 Jest tests in three suites. The SQL tests use real SQLite via Node, with an adapter for the Expo calls. The component tests run in React Native Testing Library with native modules, navigation, icons and animations substituted.
- Exported both Android and iOS production JavaScript bundles with Hermes using the clean installation. The Expo configuration inspection showed Android permission removal directives for Internet, network state and audio recording in offline mode.
- Exercised 2,000 workouts with 6,000 sets in SQLite, checking aggregation, rebuilding records and using the date index. This verifies the data path. Frame rate and memory on physical phones remain unmeasured.

The ZIP has no signing credentials or installable binaries. Android and iOS native builds, startup on a device and the release checks below are unverified. Use disposable data for the reset and import tests.

## Phase 1 · Foundation

Built the four-tab shell and stack screens, SQLite upgrades, local preferences, light and dark palettes and four-step onboarding.

- [ ] Start with an empty install. Try a missing name, invalid birth date and out-of-range height. Change to imperial before entering height.
- [ ] Complete all four steps, reopen and check that the initial weight and optional goal appear once. On another clean install skip steps 2–4.
- [ ] Switch system appearance, theme and units. Verify the same values after switching back. Try large text, VoiceOver and TalkBack.

Limit — dates use YYYY-MM-DD and times use 24-hour HH:mm. Numeric entry uses platform keyboards. Test the smallest phones with RPE on.

## Phase 2 · Training

Built the library, template editor, set logger, rest countdown, records, resume flow, summary and history editing.

- [ ] Create a custom exercise, mark it as a favorite, find it via filters, edit it and archive it. Drag a template handle and verify order after reopening.
- [ ] Start an empty session. Add bench press, pull-ups, plank and running. Check the four input modes. Hold a set number and select warmup. Verify the set contributes no volume.
- [ ] Log 60 kg × 8 and a duplicate working set. Expect 960 kg total. Test swipe, undo, notes, movement replacement and a three-exercise superset.
- [ ] Change the rest period, add and subtract 15 seconds and skip. Complete another set, background the phone and test the alert. Kill and reopen during a workout. Resume and confirm saved values and elapsed time.
- [ ] Finish with one unchecked set. Cancel once, then confirm removal, add effort and save a template. Check summary, shared text, Home and History. Repeat and copy Last. Beat a record, edit the set and delete the earlier workout. Check recalculation.

Limits — previous performance uses the same set number. Empty exercises and unchecked sets are trimmed on confirmation. Editing a saved workout writes through immediately. A template stores one default prescription per movement. Grouping a superset labels its members and does not enforce their order.

## Phase 3 · Body and goals

Built measurements, dated charts, photo comparison, dashboard and six goal types.

- [ ] Add two dated weights, percentage body fat and tape measurements. Check trends over each range. Edit one, delete one and inspect BMI, lean mass and the goal.
- [ ] Deny camera permission and try gallery selection. Add two poses on different dates. Compare, restart and delete one private copy.
- [ ] Log an increasing custom goal and a decreasing weight goal. Check remaining amount and achievement. Verify that a flat or insufficient trend does not produce a date.

Limits — estimated dates depend on available points. The current fitness formulas are general adult estimates. Measurements and targets can be entered manually. The photo grid depends on local storage and OS photo picker support.

## Phase 4 · Daily log

Built meal entries and favorites, serving scaling, calorie targets, water, sleep and recovery check-ins.

- [ ] Save a food for 100 g and log 150 g. Check the 1.5× result, then copy a meal to today. Test calorie-only logging and remove one entry.
- [ ] Override targets, then clear a calorie override to return to the estimate. Add 250 ml, 500 ml and a custom drink. Test undo and the seven-day view.
- [ ] Log 23:00–07:00 on the wake date. Check for eight hours on a day without a time change. Pair sleep and energy across at least 14 dates with three or more nights on each side of seven hours.

Limits — the meal database is personal and manual. Insights are descriptive. The sleep form accepts one interval per wake date.

## Phase 5 · Planning, analysis and privacy

Built weekly programs, local reminders, calendar history, charts, streaks, export, restore, reset and optional device authentication.

- [ ] Activate each preset and verify the home routine, then edit a program day into a rest day. Check current and longest streak after a date change.
- [ ] Schedule a reminder for a few minutes ahead. Try permission denied, enable in OS settings, edit, toggle off, reboot and recheck. Verify weekly weigh-in, program weekdays and water windows.
- [ ] Test history search, date selection, exercise filter, range switches and strength details. Check that deleting a workout changes charts and totals.
- [ ] Save JSON with photos and CSV with a comma in workout notes. Verify CSV quoting and JSON restore on a separate test install. Try invalid JSON and a broken foreign key. Confirm the current log survives.
- [ ] Test lock after backgrounding and after restart. Test both cancel steps before erasing a disposable log. Confirm onboarding returns and no old alerts fire.

Limits — OS scheduling, battery saver, silent mode and focus settings affect timing and vibration. The app schedules up to 60 repeated alert times, reserving room for rest alerts. JSON is assembled in memory and contains base64 photo data. Very large photo libraries can exceed device memory. Backups are private plaintext. Restoring a backup from an unknown source is discouraged.

## Phase 6 · Release checks

Built automated calculation, migration, workflow, rollback, scale and screen tests.

- [ ] Run npm ci, npm run typecheck and npm test on the release machine. Build the Android APK and an iOS internal build from the README instructions.
- [ ] Cold-start each standalone build in airplane mode without Metro running. Complete onboarding and the full logging sequence. Reopen without connectivity.
- [ ] Inspect final Android permissions and the iOS usage strings. Test camera, image picker, file sharing, haptics, sleep/wake, biometrics and reminders on real devices.
- [ ] Profile long workout lists, scrolling, the largest backup you expect to use, and responsive controls with the keyboard open. Test switching the timezone and DST transitions.

Limit — a successful bundle export checks JavaScript packaging only. Complete the native and visual checks before treating a build as ready for public distribution.
