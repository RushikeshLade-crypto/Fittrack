# FitTrack source listing

```text
FitTrack/
  .gitignore
  README.md
  DEVICE-CHECKS.md
  package.json
  package-lock.json
  tsconfig.json
  app.config.js
  eas.json
  jest.config.js
  index.ts
  App.tsx
  assets/icon.png
  assets/mark.svg
  src/components/RestTimer.tsx
  src/components/SetRow.tsx
  src/components/ui.tsx
  src/db/index.ts
  src/db/schema.ts
  src/db/seed.ts
  src/icons.ts
  src/screens/Body.tsx
  src/screens/Daily.tsx
  src/screens/Library.tsx
  src/screens/Overview.tsx
  src/screens/Planner.tsx
  src/screens/Settings.tsx
  src/screens/Training.tsx
  src/services/alerts.ts
  src/services/backup.ts
  src/services/math.ts
  src/services/training.ts
  tests/components.test.tsx
  tests/database.test.ts
  tests/math.test.ts
  tests/setup.ts
  SOURCE.md
```

The following blocks mirror the project files. The PNG is encoded as base64. This listing itself is excluded to avoid recursion.

## .gitignore

````text
node_modules/
.expo/
android/
ios/
dist/
coverage/
*.jks
*.p8
*.p12
.env*
*.sqlite*
````

## README.md

````markdown
# FitTrack

```text
FitTrack/
  App.tsx                    App startup, navigation, lock, notices and themes
  index.ts                   Expo entry
  app.config.js              Permissions, package identifiers and offline flag
  eas.json                   Development, preview APK and production AAB profiles
  package.json               Exact runtime and tooling versions
  package-lock.json          Reproducible npm installation
  tsconfig.json
  jest.config.js
  assets/
    mark.svg
    icon.png
  src/
    icons.ts                 Named SVG icons
    components/
      ui.tsx                 Palette, layout, forms, charts, rings and sheets
      SetRow.tsx
      RestTimer.tsx
    db/
      schema.ts              Versioned SQL, indexes and relational constraints
      seed.ts                Exercise catalogue, templates and program presets
      index.ts               SQLite access, transactions, Zustand and goal updates
    screens/
      Settings.tsx           Onboarding, settings, reminders and privacy
      Training.tsx           Workout start, logger, edit and summary
      Planner.tsx            Templates and weekly programs
      Library.tsx            Exercise picker and detail
      Overview.tsx           Home, trends, calendar, history and records
      Body.tsx               Measurements, photos and goals
      Daily.tsx              Food, water, sleep and recovery
    services/
      math.ts
      training.ts
      alerts.ts
      backup.ts
  tests/
    setup.ts
    math.test.ts
    database.test.ts
    components.test.tsx
  DEVICE-CHECKS.md           Six phases, test cases and limits
  SOURCE.md                  Path-labelled source listing
```

FitTrack is a single-person Expo SDK 58 app for Android and iOS. The ZIP contains buildable source. A signed installer requires a separate native build. Start with a compatible Expo Go client for a quick look, or use the preview APK for standalone Android use.

## 1. Prepare the project

1. Extract the ZIP. Open the FitTrack folder in a terminal. The current directory should contain package.json.
2. Use Node.js 24 LTS, version 24.3 or later in the 24 series. Development and tests were run with Node 24.24 and npm 11. Node's built-in SQLite module powers the database test adapter.
3. Install dependencies and check the project.

```sh
npm ci
npm run typecheck
npm test
```

Internet is needed to download development tools and packages. No API keys or .env file are needed.

## 2. Quick run on a phone

1. Install an [Expo Go version for SDK 58](https://expo.dev/go?sdkVersion=58) on your Android or iOS device if available. If the store client reports an SDK mismatch, use a development build below.
2. Connect the phone and computer to the same Wi-Fi network. Run the following command.

```sh
npx expo start --go
```

3. On Android, choose Scan QR code in Expo Go. On iOS, use Camera and open the link. Allow local network access for development. Keep the terminal running.
4. Complete onboarding. The birth date format is YYYY-MM-DD. Allow notifications when prompted if you want background rest alerts.
5. Try Train → Push → Start. Enter a weight on the first row, tap its check mark and finish. Confirm removal of incomplete rows. Open Progress → History.

Expo Go has its own storage and permissions. Export your log before switching to another build. Use a native build for biometric and offline acceptance checks. A development session may need the computer even though all log data is local.

## 3. Native development builds

For Android, install Android Studio, the Android SDK and a compatible JDK. Create an emulator or enable USB debugging on your phone, connect it and accept the computer prompt. For iOS, use macOS with Xcode and its command line tools, and configure signing for a physical device.

```sh
npx expo run:android --device
npx expo run:ios --device
```

Run the command for your platform only. The first run generates the native project. For subsequent JavaScript edits run `npx expo start --dev-client`. If you change native plugins, rebuild the client. Keep generated folders out of source control when using Expo prebuild.

## 4. Install an Android APK without a development server

Use the original extracted project for cloud builds. EAS uploads the source project to Expo. Your device database is not in that project. Keep personal exports outside the folder.

1. Choose your own reverse-domain identifiers in app.config.js before distribution. The included identifiers are com.fittrack.personal.
2. Log in to Expo and create or link your own EAS project.

```sh
npx eas-cli@latest login
npx eas-cli@latest init
```

3. If EAS reports that it cannot update the dynamic configuration, copy the project UUID it gives you. Under the existing expo object in app.config.js add the extra.eas.projectId property with that UUID as a string. Set the expo owner field to your Expo username if prompted. Verify with `npx eas-cli@latest project:info`.
4. Run the preview build. For a new application you can let EAS generate and manage the Android signing key. Keep that key for updates.

```sh
npx eas-cli@latest build --platform android --profile preview
```

5. Open the resulting build link on the Android phone. Download the APK and open it. If required, allow installs from the browser for this installation, then turn that permission off again. Launch once in airplane mode with the computer disconnected.
6. To update an installed app, keep the same package identifier and signing key. Back up the log before uninstalling or changing signing keys.

For a cloud development client use the development profile instead. On physical iOS devices, register the device first and follow Apple's signing prompts. Distribution normally requires Apple Developer Program access.

```sh
npx eas-cli@latest build --platform android --profile development
npx eas-cli@latest device:create
npx eas-cli@latest build --platform ios --profile development
npx expo start --dev-client
```

## 5. Android App Bundle or signed iOS build

```sh
npx eas-cli@latest build --platform android --profile production
npx eas-cli@latest build --platform ios --profile production
```

The Android production profile outputs an AAB for Play Console. Use the preview profile for an installable APK. Increment native build numbers for store updates. A build does not publish automatically. See [Expo APK instructions](https://docs.expo.dev/build-reference/apk/) and [development builds](https://docs.expo.dev/develop/development-builds/introduction/).

The preview and production profiles set FITTRACK_OFFLINE=1. During prebuild this removes Android Internet and network-state permissions. For local release builds set the same environment variable before generating native projects. Development builds use Metro and keep networking available. Check the final merged manifest in Android Studio before release. OTA updates are disabled.

## How to use the log

- Home shows a scheduled routine, quick start, weekly totals, personal records, goals, water and food. Use the top-right settings control to change profile, units, theme, week start, training and nutrient targets.
- Train includes 187 exercises, seven editable routines and three weekly plans. Activate a program in Programs. Blocks repeat until paused. Tap a movement in the exercise library to see history and set its rest duration.
- In an active workout, tap Last to copy, tap the check mark to complete and start rest, tap or hold the set number for set type, and swipe left to remove with undo. Use the exercise menu to group a superset, replace, move, annotate or open history. Enter duration in seconds. Changes are saved immediately, including edits to earlier workouts. Finish to trim unchecked rows.
- Body offers measurements, a moving average, photo comparison, goals and sleep logs. Select two photos for comparison. Choose one for deletion. Log sleep under the wake date.
- Home → Log food includes manual and saved food, calories only, copying meals, a macro chart and water history. Enter totals for the entire stated quantity. Selecting another quantity from Saved scales the nutrients.
- Progress shows volume and frequency trends, a workout calendar, records and searchable sessions. Select a movement under Strength by exercise for its estimated 1RM and maximum weight.
- Export from Settings. JSON includes photo bytes, relational data and settings. CSV has one row per set, with millisecond timestamps and metric values. Restore replaces current data after confirmation. It keeps this device's lock preference and clears the transient rest alarm. The backup format must match this schema version.

## Architecture and local storage

SQLite in WAL mode is the source of truth. Startup applies ordered SQL migrations using PRAGMA user_version and seeds only a new database. Multi-table changes run in transactions. Zustand holds the active timer, notice state and a revision counter for focused screens. The local-day key is YYYY-MM-DD. Workout and sleep timestamps are in Unix milliseconds. Loads and body measurements use kilograms and centimetres internally. Set distance uses metres, distance goals use kilometres and drinks use millilitres. Imperial display uses US fluid ounces.

### Database relationships

```text
user_profile          single local profile
settings              key and value preferences
programs              1 → many program_days → optional workout_templates
workout_templates     1 → many template_exercises → exercises
workout_templates     1 → many workouts, with nullable template references
workouts              1 → many workout_exercises → exercises
workout_exercises     1 → many sets
goals                 1 → many goal_entries, optional link to exercises
schedule_history      effective dates and planned rest weekdays
body_metrics          dated measurements
progress_photos       dated private file references
saved_foods           reusable nutrition facts
food_entries          dated snapshots of meal portions
water_logs            dated drink amounts
sleep_logs            one per wake date
recovery_logs         one per check-in date
reminders             local schedules
performances          view of completed sets with workout and exercise details
```

### Calculation choices

- Epley estimated 1RM uses load × (1 + reps ÷ 30). Volume excludes warm-ups and incomplete sets. The first qualifying performance sets the baseline. A later set earns a badge when it increases a best, including a cumulative best session volume. Records are rebuilt chronologically for affected exercises.
- Weight smoothing includes the current date and six previous calendar days. BMI uses adult thresholds. Lean mass uses the latest available body fat percentage. Targets use the Mifflin–St Jeor constants, the selected activity multiplier and goal adjustment. Unspecified gender uses the midpoint constant as an approximation. Protein starts at 1.8 g/kg. Manual overrides take priority.
- Streaks count completed sessions and planned rest days from schedule activation. Today stays open until midnight. Frequency is sessions in a calendar week. Distance is the best single logged distance. Custom goals use manual entries. Projections use least-squares trends over 30 calendar days and are hidden without a forward estimate.
- Charts show observations in chronological order. Very long series are sampled to around 120 plotted points. Recorded history stays intact. Training volume is grouped by the chosen week start or by calendar month.
- There is no user account, server, analytics or automatic cloud sync. The application stores data in its own sandbox. Device-level backups and explicit share destinations are controlled separately. Biometric gating protects access to the interface. Database files and exported backups are unencrypted.

See DEVICE-CHECKS.md for the release checklist and limitations. SOURCE.md includes the individual editable files as labelled code blocks for reading or copying. Use the actual source files for development.
````

## DEVICE-CHECKS.md

````markdown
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
````

## package.json

````json
{
  "name": "fittrack-local",
  "version": "1.0.0",
  "private": true,
  "main": "index.ts",
  "scripts": {
    "start": "expo start",
    "android": "expo run:android",
    "ios": "expo run:ios",
    "test": "jest --runInBand",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@react-navigation/bottom-tabs": "7.23.0",
    "@react-navigation/native": "7.5.4",
    "@react-navigation/native-stack": "7.21.3",
    "date-fns": "4.4.0",
    "expo": "58.1.4",
    "expo-dev-client": "58.0.23",
    "expo-document-picker": "58.0.5",
    "expo-file-system": "58.0.18",
    "expo-haptics": "58.0.8",
    "expo-image-picker": "58.0.10",
    "expo-keep-awake": "58.0.4",
    "expo-linear-gradient": "58.0.4",
    "expo-local-authentication": "58.0.3",
    "expo-notifications": "58.1.12",
    "expo-sharing": "58.0.24",
    "expo-sqlite": "58.0.19",
    "expo-system-ui": "58.0.7",
    "lucide-react-native": "1.94.0",
    "react": "19.3.0",
    "react-hook-form": "7.93.0",
    "react-native": "0.88.2",
    "react-native-gesture-handler": "3.3.0",
    "react-native-gifted-charts": "1.4.83",
    "react-native-reanimated": "4.7.1",
    "react-native-safe-area-context": "5.11.1",
    "react-native-screens": "4.31.0",
    "react-native-svg": "15.16.0",
    "react-native-worklets": "0.13.3",
    "zod": "4.6.7",
    "zustand": "5.1.0"
  },
  "devDependencies": {
    "@testing-library/react-native": "14.1.1",
    "@types/jest": "30.0.0",
    "@types/react": "19.3.4",
    "jest": "30.5.2",
    "jest-expo": "58.0.17",
    "prettier": "3.10.3",
    "react-test-renderer": "19.3.0",
    "test-renderer": "1.3.3",
    "typescript": "6.0.3"
  }
}
````

## package-lock.json

````json
{
  "name": "fittrack-local",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "fittrack-local",
      "version": "1.0.0",
      "dependencies": {
        "@react-navigation/bottom-tabs": "7.23.0",
        "@react-navigation/native": "7.5.4",
        "@react-navigation/native-stack": "7.21.3",
        "date-fns": "4.4.0",
        "expo": "58.1.4",
        "expo-dev-client": "58.0.23",
        "expo-document-picker": "58.0.5",
        "expo-file-system": "58.0.18",
        "expo-haptics": "58.0.8",
        "expo-image-picker": "58.0.10",
        "expo-keep-awake": "58.0.4",
        "expo-linear-gradient": "58.0.4",
        "expo-local-authentication": "58.0.3",
        "expo-notifications": "58.1.12",
        "expo-sharing": "58.0.24",
        "expo-sqlite": "58.0.19",
        "expo-system-ui": "58.0.7",
        "lucide-react-native": "1.94.0",
        "react": "19.3.0",
        "react-hook-form": "7.93.0",
        "react-native": "0.88.2",
        "react-native-gesture-handler": "3.3.0",
        "react-native-gifted-charts": "1.4.83",
        "react-native-reanimated": "4.7.1",
        "react-native-safe-area-context": "5.11.1",
        "react-native-screens": "4.31.0",
        "react-native-svg": "15.16.0",
        "react-native-worklets": "0.13.3",
        "zod": "4.6.7",
        "zustand": "5.1.0"
      },
      "devDependencies": {
        "@testing-library/react-native": "14.1.1",
        "@types/jest": "30.0.0",
        "@types/react": "19.3.4",
        "jest": "30.5.2",
        "jest-expo": "58.0.17",
        "prettier": "3.10.3",
        "react-test-renderer": "19.3.0",
        "test-renderer": "1.3.3",
        "typescript": "6.0.3"
      }
    },
    "node_modules/@asamuzakjp/css-color": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/@asamuzakjp/css-color/-/css-color-3.2.0.tgz",
      "integrity": "sha512-K1A6z8tS3XsmCMM86xoWdn7Fkdn9m6RSVtocUrJYIwZnFVkng/PvkEoWtOWmP+Scc6saYWHWZYbndEEXxl24jw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@csstools/css-calc": "^2.1.3",
        "@csstools/css-color-parser": "^3.0.9",
        "@csstools/css-parser-algorithms": "^3.0.4",
        "@csstools/css-tokenizer": "^3.0.3",
        "lru-cache": "^10.4.3"
      }
    },
    "node_modules/@asamuzakjp/css-color/node_modules/lru-cache": {
      "version": "10.4.3",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-10.4.3.tgz",
      "integrity": "sha512-JNAzZcXrCt42VGLuYz0zfAzDfAvJWW6AfYlDBQyDV5DClI2m5sAmK+OIO7s59XfsRsWHp02jAJrRadPRGTt6SQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/@babel/code-frame": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/code-frame/-/code-frame-7.29.20.tgz",
      "integrity": "sha512-ftjFDL2cqMzvvK/x59SijatQjZM4E3T3bPdE7SyLerjEKvoVwQ6KZHGNqadPM75GWCIWNf6oH5HhF+0zP1bVIA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-validator-identifier": "^7.29.20",
        "js-tokens": "^4.0.0",
        "picocolors": "^1.1.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/compat-data": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/compat-data/-/compat-data-7.29.17.tgz",
      "integrity": "sha512-pC/HCNB1loXYCLB9S7FDieWKJiXH8LJTUGFvVAm+7hWUKBjL07EcvVITNH9KlXdS/TTSbChZHZCYx/yag6LbRw==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/core/-/core-7.29.20.tgz",
      "integrity": "sha512-jtsdQMo4rwKb5Bejuwd/gcKTD5KXN+SlTb2mFLoF0zOaX6S7J6szGR7ikBN2ZTc/P7ThlJXl+hY0Ffwp07SE0A==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.20",
        "@babel/generator": "^7.29.20",
        "@babel/helper-compilation-targets": "^7.29.17",
        "@babel/helper-module-transforms": "^7.29.20",
        "@babel/helpers": "^7.29.20",
        "@babel/parser": "^7.29.20",
        "@babel/template": "^7.29.17",
        "@babel/traverse": "^7.29.20",
        "@babel/types": "^7.29.20",
        "@jridgewell/remapping": "^2.3.5",
        "convert-source-map": "^2.0.0",
        "debug": "^4.1.0",
        "gensync": "^1.0.0-beta.2",
        "json5": "^2.2.3",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/babel"
      }
    },
    "node_modules/@babel/generator": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/generator/-/generator-7.29.20.tgz",
      "integrity": "sha512-CP+d9PAZ0DAhU0XitSac0Nv8867k1NdTyR1z/YLha+kKLpW+E7NPciCK4nvV7H7rebRxpiWPoawM6FFT/61Buw==",
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.29.20",
        "@babel/types": "^7.29.20",
        "@jridgewell/gen-mapping": "^0.3.12",
        "@jridgewell/trace-mapping": "^0.3.28",
        "jsesc": "^3.0.2"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-annotate-as-pure": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-annotate-as-pure/-/helper-annotate-as-pure-7.29.17.tgz",
      "integrity": "sha512-fvR+p3NNtZADSaekH7R5hVcv8uv0kDCXWlro7XVlH867QOLHs+u1e6NVcmCX7TUJNL9nqIVwNcz0Um3Glo0niQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-compilation-targets": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-compilation-targets/-/helper-compilation-targets-7.29.17.tgz",
      "integrity": "sha512-6uFqkZstBw0lSRaEr/7HNuqURHubX4BvnN0FbbIBNFa5/nUcKLp5AFubCcUlbik9mI/Ztsz3mdjjpqoF3dVqrA==",
      "license": "MIT",
      "dependencies": {
        "@babel/compat-data": "^7.29.17",
        "@babel/helper-validator-option": "^7.29.17",
        "browserslist": "^4.24.0",
        "lru-cache": "^5.1.1",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-create-class-features-plugin": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-create-class-features-plugin/-/helper-create-class-features-plugin-7.29.20.tgz",
      "integrity": "sha512-ei3VKQnLH30xusR3fDcpp3/jbaEibzwOIiJPrCT+nQHAQuWQVrTnrWhJMDPjO5eE3YM5wFnSJaBKBgAmTo4ZEA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-annotate-as-pure": "^7.29.17",
        "@babel/helper-member-expression-to-functions": "^7.29.18",
        "@babel/helper-optimise-call-expression": "^7.29.17",
        "@babel/helper-replace-supers": "^7.29.17",
        "@babel/helper-skip-transparent-expression-wrappers": "^7.29.17",
        "@babel/traverse": "^7.29.20",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/helper-create-regexp-features-plugin": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-create-regexp-features-plugin/-/helper-create-regexp-features-plugin-7.29.20.tgz",
      "integrity": "sha512-VV8kHpBHYpG7NivtWcr5dOz9QwBjWACcxYV0/LWP56PMU3TWl2w2h121ExKnEHKQuA5mov5cuEWlYOg1tEC9Aw==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-annotate-as-pure": "^7.29.17",
        "regexpu-core": "^6.5.4",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/helper-define-polyfill-provider": {
      "version": "0.6.8",
      "resolved": "https://registry.npmjs.org/@babel/helper-define-polyfill-provider/-/helper-define-polyfill-provider-0.6.8.tgz",
      "integrity": "sha512-47UwBLPpQi1NoWzLuHNjRoHlYXMwIJoBf7MFou6viC/sIHWYygpvr0B6IAyh5sBdA2nr2LPIRww8lfaUVQINBA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-compilation-targets": "^7.28.6",
        "@babel/helper-plugin-utils": "^7.28.6",
        "debug": "^4.4.3",
        "lodash.debounce": "^4.0.8",
        "resolve": "^1.22.11"
      },
      "peerDependencies": {
        "@babel/core": "^7.4.0 || ^8.0.0-0 <8.0.0"
      }
    },
    "node_modules/@babel/helper-globals": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-globals/-/helper-globals-7.29.17.tgz",
      "integrity": "sha512-SeQUwFlH8hH1vjUmBFeqwxt6Nsjp01MKEZOtZPJ86lpA4GBdb/o0dShjC+Awf7v74/+84KIL1RiJ4TOJj6gU+A==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-member-expression-to-functions": {
      "version": "7.29.18",
      "resolved": "https://registry.npmjs.org/@babel/helper-member-expression-to-functions/-/helper-member-expression-to-functions-7.29.18.tgz",
      "integrity": "sha512-o6pvKH62awhMKXgjTDXfKdUBM6ZIaKoeqKHuZiADWQnOl3H+L8vLp5CdL5BgMSD5scUe220RgdFZ3jfKsWhEgQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-skip-transparent-expression-wrappers": "^7.29.17",
        "@babel/traverse": "^7.29.18",
        "@babel/types": "^7.29.18"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-module-imports": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-module-imports/-/helper-module-imports-7.29.17.tgz",
      "integrity": "sha512-bLxkfvUEHeWShbadKTm7EfDCkosXZh6PjWEa9bYiCuob24c0nm388ara2Hz6KisGaXe+XCsi6VyfJNSJjeUUwg==",
      "license": "MIT",
      "dependencies": {
        "@babel/traverse": "^7.29.17",
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-module-transforms": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-module-transforms/-/helper-module-transforms-7.29.20.tgz",
      "integrity": "sha512-rKaxCI9DAri2gcz+ha+Ck14stgOhrMtJ6GDbh5I2J21YjaR6pjlRG3hCrTmXk0NVmcDJXH0OYQgPanW3k9SI9A==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-module-imports": "^7.29.17",
        "@babel/helper-validator-identifier": "^7.29.20",
        "@babel/traverse": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/helper-optimise-call-expression": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-optimise-call-expression/-/helper-optimise-call-expression-7.29.17.tgz",
      "integrity": "sha512-3D6B+IxDVqg0s3oLUe6p5nQ4VYtJSeLLyvd9c2dwrxVbd4uoyPjUNq23uhfhq21kjhFX2pJu15jVcMBYgLstjA==",
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-plugin-utils": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-plugin-utils/-/helper-plugin-utils-7.29.17.tgz",
      "integrity": "sha512-pdztM6tDPJu52CYy07frAD1XpDAvndtxPhPyehcarNv5Pyq5hutWmTVXd0XIPaI749vUIJ+vxG6KYWoVExn+lg==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-remap-async-to-generator": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-remap-async-to-generator/-/helper-remap-async-to-generator-7.29.17.tgz",
      "integrity": "sha512-F9ozmdIK2VONOv/sGnx7hVvA/bEUHMxSnoeaBN/E3FjZ7PnrUqJx7jnRH8qtqvw4mj37qpex00Fc0Bcu1C4RiQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-annotate-as-pure": "^7.29.17",
        "@babel/helper-wrap-function": "^7.29.17",
        "@babel/traverse": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/helper-replace-supers": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-replace-supers/-/helper-replace-supers-7.29.17.tgz",
      "integrity": "sha512-yFmWa/3E81mCG9aHvkgfgnEncEM7QrpYwl5HawGN1ZbJ0n7UgegbcVYZRB+YJraRVAxhsrgqVQXjjnojdumcSw==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-member-expression-to-functions": "^7.29.17",
        "@babel/helper-optimise-call-expression": "^7.29.17",
        "@babel/traverse": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/helper-skip-transparent-expression-wrappers": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-skip-transparent-expression-wrappers/-/helper-skip-transparent-expression-wrappers-7.29.17.tgz",
      "integrity": "sha512-Qu080ZNwb6ZDozXfjjWvPTy+6dTWanQgmBHb/wIivl3yeZvvE27UWBEdn5d6U1WOide3kh+/B+7Xm0tvI/+Ygg==",
      "license": "MIT",
      "dependencies": {
        "@babel/traverse": "^7.29.17",
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-string-parser": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-string-parser/-/helper-string-parser-7.29.20.tgz",
      "integrity": "sha512-sPRQqeKNPZPktD7DhGmytVyH0Ay2SSAMww5db18ElaHSYjeQAJU6sDteBQSNRK9lJyOMPReVD5AzsFDAE2vhew==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-validator-identifier": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-identifier/-/helper-validator-identifier-7.29.20.tgz",
      "integrity": "sha512-k1kpe/n+l8pQW3pgxjRZQbnesfk1DSQpVV7pQ98VEe0EtK4LD79cFg576z6epzA/5WsKv5Gm866TD2tkH2+kvA==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-validator-option": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-option/-/helper-validator-option-7.29.17.tgz",
      "integrity": "sha512-Pr+bjfbd4TYVax16KyHVyElTnid5nbWQWQvA/dPlESoKVZ8B4eTAUhoqug/mtD9hWAEgIQIOyvjUBMI9HjdrGw==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-wrap-function": {
      "version": "7.29.18",
      "resolved": "https://registry.npmjs.org/@babel/helper-wrap-function/-/helper-wrap-function-7.29.18.tgz",
      "integrity": "sha512-rw52MzW2hI+cW8XTXZttTcibXzvEhFpspjxRLA8aFpBNpIboA0KDF31uDrQBKy5e8p085ocd9uBEdNFIba9amw==",
      "license": "MIT",
      "dependencies": {
        "@babel/template": "^7.29.17",
        "@babel/traverse": "^7.29.18",
        "@babel/types": "^7.29.18"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helpers": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helpers/-/helpers-7.29.20.tgz",
      "integrity": "sha512-4XQ2h72x+yjcaUL1YSrHhd/OOzR5AKC6eIVS1goz1/4oGAMzRAyAiHPUKzHPmia/HWVna43J4IC148e6jEMIUg==",
      "license": "MIT",
      "dependencies": {
        "@babel/template": "^7.29.17",
        "@babel/types": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/parser": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/parser/-/parser-7.29.20.tgz",
      "integrity": "sha512-hp/uLQa2Si2A8J2gOh0q6rWHuJq3krhqPS9NiTUKj4VNZrnvNd+Dicy+Ot0uJTVKc63XLZnny0Rg9KdUZLvHKQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.29.20"
      },
      "bin": {
        "parser": "bin/babel-parser.js"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@babel/plugin-proposal-decorators": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-proposal-decorators/-/plugin-proposal-decorators-7.29.17.tgz",
      "integrity": "sha512-Rj1cf4Q2AOL4hG1D3ggTUXuiXvSFXM1yTExSdTkkceOLa/CeLUL4c9d7gJUPrNldahfN/Lx1Hot7kdiFICMJlA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-create-class-features-plugin": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/plugin-syntax-decorators": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-proposal-export-default-from": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-proposal-export-default-from/-/plugin-proposal-export-default-from-7.29.17.tgz",
      "integrity": "sha512-43NfSPdDQvOkVKNtakPzF4TqwteKxlFB7kKSvmiCzGy/ojN40cF6hmafm79zKrp4E/iDWo+rnbRM1PHC6NcP9Q==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-async-generators": {
      "version": "7.8.4",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-async-generators/-/plugin-syntax-async-generators-7.8.4.tgz",
      "integrity": "sha512-tycmZxkGfZaxhMRbXlPXuVFpdWlXpir2W4AMhSJgRKzk/eDlIXOhb2LHWoLpDF7TEHylV5zNhykX6KAgHJmTNw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.8.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-bigint": {
      "version": "7.8.3",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-bigint/-/plugin-syntax-bigint-7.8.3.tgz",
      "integrity": "sha512-wnTnFlG+YxQm3vDxpGE57Pj0srRU4sHE/mDkt1qv2YJJSeUAec2ma4WLUnUPeKjyrfntVwe/N6dCXpU+zL3Npg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.8.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-class-properties": {
      "version": "7.12.13",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-class-properties/-/plugin-syntax-class-properties-7.12.13.tgz",
      "integrity": "sha512-fm4idjKla0YahUNgFNLCB0qySdsoPiZP3iQE3rky0mBUtMZ23yDJ9SJdg6dXTSDnulOVqiF3Hgr9nbXvXTQZYA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.12.13"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-class-static-block": {
      "version": "7.14.5",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-class-static-block/-/plugin-syntax-class-static-block-7.14.5.tgz",
      "integrity": "sha512-b+YyPmr6ldyNnM6sqYeMWE+bgJcJpO6yS4QD7ymxgH34GBPNDM/THBh8iunyvKIZztiwLH4CJZ0RxTk9emgpjw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.14.5"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-decorators": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-decorators/-/plugin-syntax-decorators-7.29.17.tgz",
      "integrity": "sha512-n2LsiLBBEzs1KquB1QHY3z1PbdYVPGN2rTcNEHTwOVcU/Sjkw4325yL8X6ivCWIVnkdnuFK0mCRdJ74adA4B5A==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-dynamic-import": {
      "version": "7.8.3",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-dynamic-import/-/plugin-syntax-dynamic-import-7.8.3.tgz",
      "integrity": "sha512-5gdGbFon+PszYzqs83S3E5mpi7/y/8M9eC90MRTZfduQOYW76ig6SOSPNe41IG5LoP3FGBn2N0RjVDSQiS94kQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.8.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-export-default-from": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-export-default-from/-/plugin-syntax-export-default-from-7.29.17.tgz",
      "integrity": "sha512-W49e4IkeNiuSniPwcT5qb2HK8QqmC+0DOnBEaGzgEAXQ4SwhiWf3AfyRIEfa42kZ0CZON7SiwQbUwuW2uRtmOw==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-flow": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-flow/-/plugin-syntax-flow-7.29.17.tgz",
      "integrity": "sha512-x3+ngZuQRMinIOvrp6m5Z9DPWnlrC/KH52Xfhrb6BMxhNfDuVmkZS4JBg6HzGnRv1zU3aTkuSNDI3NSeU0MVYQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-import-attributes": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-import-attributes/-/plugin-syntax-import-attributes-7.29.7.tgz",
      "integrity": "sha512-zGYcYfq/WmZ4V+kBIXQon9dSSc8ircGZqw9ZaNhhGj9nZkeBu1jHLBDQqYYi5WA9uawvA2sIMbry2nCFhf5Djg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-import-meta": {
      "version": "7.10.4",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-import-meta/-/plugin-syntax-import-meta-7.10.4.tgz",
      "integrity": "sha512-Yqfm+XDx0+Prh3VSeEQCPU81yC+JWZ2pDPFSS4ZdpfZhp4MkFMaDC1UqseovEKwSUpnIL7+vK+Clp7bfh0iD7g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.10.4"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-json-strings": {
      "version": "7.8.3",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-json-strings/-/plugin-syntax-json-strings-7.8.3.tgz",
      "integrity": "sha512-lY6kdGpWHvjoe2vk4WrAapEuBR69EMxZl+RoGRhrFGNYVK8mOPAW8VfbT/ZgrFbXlDNiiaxQnAtgVCZ6jv30EA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.8.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-jsx": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-jsx/-/plugin-syntax-jsx-7.29.17.tgz",
      "integrity": "sha512-HfwdKDLVNg6KjRb2z1QSkQC1EP0YIYQhg83vps+JyqOIrX9ZoVhcTYt9yeFkTy5U/iSRXRvW4S59sl/0eej5VA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-logical-assignment-operators": {
      "version": "7.10.4",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-logical-assignment-operators/-/plugin-syntax-logical-assignment-operators-7.10.4.tgz",
      "integrity": "sha512-d8waShlpFDinQ5MtvGU9xDAOzKH47+FFoney2baFIoMr952hKOLp1HR7VszoZvOsV/4+RRszNY7D17ba0te0ig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.10.4"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-nullish-coalescing-operator": {
      "version": "7.8.3",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-nullish-coalescing-operator/-/plugin-syntax-nullish-coalescing-operator-7.8.3.tgz",
      "integrity": "sha512-aSff4zPII1u2QD7y+F8oDsz19ew4IGEJg9SVW+bqwpwtfFleiQDMdzA/R+UlWDzfnHFCxxleFT0PMIrR36XLNQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.8.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-numeric-separator": {
      "version": "7.10.4",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-numeric-separator/-/plugin-syntax-numeric-separator-7.10.4.tgz",
      "integrity": "sha512-9H6YdfkcK/uOnY/K7/aA2xpzaAgkQn37yzWUMRK7OaPOqOpGS1+n0H5hxT9AUw9EsSjPW8SVyMJwYRtWs3X3ug==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.10.4"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-object-rest-spread": {
      "version": "7.8.3",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-object-rest-spread/-/plugin-syntax-object-rest-spread-7.8.3.tgz",
      "integrity": "sha512-XoqMijGZb9y3y2XskN+P1wUGiVwWZ5JmoDRwx5+3GmEplNyVM2s2Dg8ILFQm8rWM48orGy5YpI5Bl8U1y7ydlA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.8.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-optional-catch-binding": {
      "version": "7.8.3",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-optional-catch-binding/-/plugin-syntax-optional-catch-binding-7.8.3.tgz",
      "integrity": "sha512-6VPD0Pc1lpTqw0aKoeRTMiB+kWhAoT24PA+ksWSBrFtl5SIRVpZlwN3NNPQjehA2E/91FV3RjLWoVTglWcSV3Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.8.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-optional-chaining": {
      "version": "7.8.3",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-optional-chaining/-/plugin-syntax-optional-chaining-7.8.3.tgz",
      "integrity": "sha512-KoK9ErH1MBlCPxV0VANkXW2/dw4vlbGDrFgz8bmUsBGYkFRcbRwMh6cIJubdPrkxRwuGdtCk0v/wPTKbQgBjkg==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.8.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-private-property-in-object": {
      "version": "7.14.5",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-private-property-in-object/-/plugin-syntax-private-property-in-object-7.14.5.tgz",
      "integrity": "sha512-0wVnp9dxJ72ZUJDV27ZfbSj6iHLoytYZmh3rFcxNnvsJF3ktkzLDZPy/mA17HGsaQT3/DQsWYX1f1QGWkCoVUg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.14.5"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-top-level-await": {
      "version": "7.14.5",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-top-level-await/-/plugin-syntax-top-level-await-7.14.5.tgz",
      "integrity": "sha512-hx++upLv5U1rgYfwe1xBQUhRmU41NEvpUvrp8jkrSCdvGSnM5/qdRMtylJ6PG5OFkBaHkbTAKTnd3/YyESRHFw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.14.5"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-syntax-typescript": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-syntax-typescript/-/plugin-syntax-typescript-7.29.17.tgz",
      "integrity": "sha512-C1v4jKWUnV9aoCTbc7YSmxKflPzi0Geuh+mc7xuLSpNiRr3mO4i4elL8u97Ij9XKj9Iqy2aFnc1l1AMWL4DhbQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-arrow-functions": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-arrow-functions/-/plugin-transform-arrow-functions-7.29.17.tgz",
      "integrity": "sha512-q2MPYTsdY9ct1Iae6m1Dzs0H0PkDoavQtTtEvnvUdkE2xr8pcMnHLNVEdzH9KCDKg7fGxxQgir8mZhpQCIYTcA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-async-generator-functions": {
      "version": "7.29.18",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-async-generator-functions/-/plugin-transform-async-generator-functions-7.29.18.tgz",
      "integrity": "sha512-FmIE84THKR/SSTQ5sJq+YyhjN4JOqJEJcPIEFIrigWc2qUnmH/PeCqNxkGWGbD6Zm9gUx7OvVSW73E0Mz2UYSA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/helper-remap-async-to-generator": "^7.29.17",
        "@babel/traverse": "^7.29.18"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-async-to-generator": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-async-to-generator/-/plugin-transform-async-to-generator-7.29.17.tgz",
      "integrity": "sha512-gjOtlu+GMs2WR9zOFNzQTbx5IYAtchEyfolBsYP01iuF0FFz4b9MeSb5cp7MwVcFoFuavaO+EfjB+0pgBtfS/g==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-module-imports": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/helper-remap-async-to-generator": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-block-scoping": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-block-scoping/-/plugin-transform-block-scoping-7.29.20.tgz",
      "integrity": "sha512-IEEKxosWb6hbCoEY52Sgi/w1dX+g4d2c4PLMKYZenAUlExN7fj0b3/A004Zt+DWQey8qkKw1JmkrKSh/QY70/Q==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-class-properties": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-class-properties/-/plugin-transform-class-properties-7.29.17.tgz",
      "integrity": "sha512-bAPPnc6aGv3QzTkKV97Kodh2cruhycr0B9bFq8AGsQm81PyCSG+lcBCmdRtYAhvpKz+xno7REssecXrmrk6qbA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-create-class-features-plugin": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-class-static-block": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-class-static-block/-/plugin-transform-class-static-block-7.29.17.tgz",
      "integrity": "sha512-B53EzbzOZgeW+5IE3wv/MWMaPIlpZNuwY1kd0PMGBVr2nmP5ELWZJ8wywgBlfUxLgX97rZNW6j6ljenQUZtK1g==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-create-class-features-plugin": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.12.0"
      }
    },
    "node_modules/@babel/plugin-transform-classes": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-classes/-/plugin-transform-classes-7.29.20.tgz",
      "integrity": "sha512-SBsHKsSl3O76My1ANc0xhNeSX8Dy3W5ahbC8I7yX1shnJLz3JUwFB4ivl0uBF79BvcnKzb3c0h5ddhIkx5LXrQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-annotate-as-pure": "^7.29.17",
        "@babel/helper-compilation-targets": "^7.29.17",
        "@babel/helper-globals": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/helper-replace-supers": "^7.29.17",
        "@babel/traverse": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-destructuring": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-destructuring/-/plugin-transform-destructuring-7.29.17.tgz",
      "integrity": "sha512-iebptXn9fRatXQ/t0TsrZXll2WOqnoGE4NnYmTTOIJ5rto5UQOy/UJ4zfwhk39DwEwl1wWgLd1I183H2SSB3Cw==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/traverse": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-export-namespace-from": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-export-namespace-from/-/plugin-transform-export-namespace-from-7.29.17.tgz",
      "integrity": "sha512-lVj1+lRiOm2RC9SVOFJ8gslt5XWJaJofEFdqzDakbEw6ImtmuJqPVcPnJwofPq16o0zTXaRKNdvWmkIy/ASblg==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-flow-strip-types": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-flow-strip-types/-/plugin-transform-flow-strip-types-7.29.17.tgz",
      "integrity": "sha512-PHliSOh5yR2JN3PT1tRH8L6zd1NauqhXOK863WCFEmjzUphoIMG6hR/MCuoiTeDFNj8Zzu7VEwROVXOxuagLpA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/plugin-syntax-flow": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-for-of": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-for-of/-/plugin-transform-for-of-7.29.17.tgz",
      "integrity": "sha512-biX//ow5MvNtYDTzmrn/CBkvCagj3sBCtYbvnz4ID1pjOh9jcH/M+j2ExNijIH0m8gMRrI+JZUVLLA8UHEj2iQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/helper-skip-transparent-expression-wrappers": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-logical-assignment-operators": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-logical-assignment-operators/-/plugin-transform-logical-assignment-operators-7.29.17.tgz",
      "integrity": "sha512-XNVE+kwpsqhkyhiqQ4TIhuBD5z1sDpp0i9AlZwoeTJQjEgOjO/FsNZawlQ35Ohex3cLwNGog9T76a8pagdF5Ag==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-modules-commonjs": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-modules-commonjs/-/plugin-transform-modules-commonjs-7.29.17.tgz",
      "integrity": "sha512-pm8Y/ei0BNKnQDlgBxt1Gdh6nD+ulWB0xooAADgiT8TTXXPxDzU93F2OraEfei2s2X0UFvFExc4Ag9A5GE4XWQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-module-transforms": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-named-capturing-groups-regex": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-named-capturing-groups-regex/-/plugin-transform-named-capturing-groups-regex-7.29.17.tgz",
      "integrity": "sha512-TeLMadZJwUx9DXETgUsGNNRJ0tiRBLyCEduJxgqz0euez3cw5OhXp9ooCnkfOSNMZ5kzSXhJXPp6b6s2Tz+rnQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-create-regexp-features-plugin": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/plugin-transform-nullish-coalescing-operator": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-nullish-coalescing-operator/-/plugin-transform-nullish-coalescing-operator-7.29.17.tgz",
      "integrity": "sha512-hFUy6UxMqhaJSSaSKlBOPreiWWQQV0/W03nS3WSqe14LwLpbeZcvF/HTSC32Njd61JbJS9nGnadGqQB7qPeIVQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-object-rest-spread": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-object-rest-spread/-/plugin-transform-object-rest-spread-7.29.17.tgz",
      "integrity": "sha512-Po5+rRF461T40ARmQUMBuWW+ciqvezMLopf4n2GS6AR/MCVYkMB96nSUmRjMwsZiU9yWSef7Bu9pi3fXTe4F+g==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-compilation-targets": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/plugin-transform-destructuring": "^7.29.17",
        "@babel/plugin-transform-parameters": "^7.29.17",
        "@babel/traverse": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-optional-catch-binding": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-optional-catch-binding/-/plugin-transform-optional-catch-binding-7.29.17.tgz",
      "integrity": "sha512-62+soYiJwm7GqbTsejo23BAASW3lC9x80lJqrEPbDv5P/JNq0D6FEt7mfQkNrr0HRZBG7NOV81FtuSdPru31/w==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-optional-chaining": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-optional-chaining/-/plugin-transform-optional-chaining-7.29.17.tgz",
      "integrity": "sha512-RY0fenokpzl4GF1zXdWd1c7gPvInnbIQBh9SGlp3VJrcbZ12ZRXijlMMtehTpFsPum/m+7T9j6ZjIBMN9b1KhQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/helper-skip-transparent-expression-wrappers": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-parameters": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-parameters/-/plugin-transform-parameters-7.29.20.tgz",
      "integrity": "sha512-XrqxH7NtbCgiuDNN47UOoaTu31zsbDTsKCIbZZPqW1ICHe3MTz6MJxSTM3HBXEoM5KfkYa+ZBEmIAFgCkXcI1Q==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-private-methods": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-private-methods/-/plugin-transform-private-methods-7.29.17.tgz",
      "integrity": "sha512-pvDf/4JPHHI+qCf/An3PNpqWgPi5nrMTJhF1VQ6TwehNSx8UUALYkeVPoW3mVSdWi88up+OwKCrP3P1EZXY0OA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-create-class-features-plugin": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-private-property-in-object": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-private-property-in-object/-/plugin-transform-private-property-in-object-7.29.17.tgz",
      "integrity": "sha512-aL+JlLI+FjgHpMVd6NIMPHKBfEcwA7rfD53knSIUVc4RfqTArr/WyGd7AFEGuew/VgJPJZZThgxDqy0HKFmSRw==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-annotate-as-pure": "^7.29.17",
        "@babel/helper-create-class-features-plugin": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-display-name": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-display-name/-/plugin-transform-react-display-name-7.29.17.tgz",
      "integrity": "sha512-mIhA+hflKmq73ydBVpNz3Xe8+w7665LDlgOGn/KWh7rKom3KVNkwjs0ihk3mNG6eHzdzE2V+H51L6yHjv7hGpA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx/-/plugin-transform-react-jsx-7.29.17.tgz",
      "integrity": "sha512-Z1HkDczUVKI1lPWDPcnHbSYeyBgslky8Wh/oYqpLHSFVKtEAR0F26/FrFyUfzIRxVw8mJyU3gUPoGhJF3greog==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-annotate-as-pure": "^7.29.17",
        "@babel/helper-module-imports": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/plugin-syntax-jsx": "^7.29.17",
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-development": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-development/-/plugin-transform-react-jsx-development-7.29.17.tgz",
      "integrity": "sha512-EQWsw/8WE+Xuq3Hyv3xhdQofzgQ6/+hJB0vqBcqZTy6N+Xka7+VP7g59eVY4kXraiFmwvqas1trhbPxtyvv4sA==",
      "license": "MIT",
      "dependencies": {
        "@babel/plugin-transform-react-jsx": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-self": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-self/-/plugin-transform-react-jsx-self-7.29.7.tgz",
      "integrity": "sha512-TL0hMc9xzy86VD31nUiwzd5otRAcyEPcsegCxolO0PvcXuH1v0kECe/UIznYFihpkvU5wg/jk4v0TTEFfm53fw==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-source": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-source/-/plugin-transform-react-jsx-source-7.29.7.tgz",
      "integrity": "sha512-06IyK09H3wi4cGbhDBwp5gUGo0IKtnYa8tyTiephirPCK6fbobVGiXMMI5zLQ4aKEYP3wZ3ArU44o+8KMrSG/Q==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-pure-annotations": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-pure-annotations/-/plugin-transform-react-pure-annotations-7.29.17.tgz",
      "integrity": "sha512-P1Jr+L7zOUAumt3SvNOKO/xrUwRV+ytCx26n3YtbDXIgtbA56ILf/VdJ/tN8c/ACzs/Ugt5+fDpXqvniEUyYSA==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-annotate-as-pure": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-regenerator": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-regenerator/-/plugin-transform-regenerator-7.29.20.tgz",
      "integrity": "sha512-B6MTDbHfw5F3dEHldAQkziR+YJxnYzBGvbf4BoYMo+f/Vr8uih9HdcjkPwbJ/FV/I47C78AaJ/1Utjgj9hEqMw==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/traverse": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-runtime": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-runtime/-/plugin-transform-runtime-7.29.20.tgz",
      "integrity": "sha512-fbd04t2rz7QvtbQNza2IlJJ3IAMGBHEFE5usGcajwVCjkhyM6aoui/oZXE7QWYGN0gaGZe/zIRUnYBH7HZmk+g==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-module-imports": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17",
        "babel-plugin-polyfill-corejs2": "^0.4.14",
        "babel-plugin-polyfill-corejs3": "^0.13.0",
        "babel-plugin-polyfill-regenerator": "^0.6.5",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-shorthand-properties": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-shorthand-properties/-/plugin-transform-shorthand-properties-7.29.17.tgz",
      "integrity": "sha512-Ip4Jg7tcuIj6fS1vHZPW5EWKqoAaojBKXhN+nkIVWP3jZROJj2w4CkgCTgR3YGLLYfoD6HBhE6RESr3DxeZimw==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-template-literals": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-template-literals/-/plugin-transform-template-literals-7.29.17.tgz",
      "integrity": "sha512-FP1wNBcgqBxy5Yun/enep9Qv2T8ur02ObbM+o/TJvwH1qOfqWJTA5G5n+jxjhLOMm5LRA+mjjOhzan3M1RrYEw==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-typescript": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-typescript/-/plugin-transform-typescript-7.29.20.tgz",
      "integrity": "sha512-GTkD4ShHQNGwuwe/KkjzSnOltZskw77UuLhjTB3VZoyf4wWuHGqw2ON9ERG3P6Guo/78aBoYxMeZNntcfIGo4g==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-annotate-as-pure": "^7.29.17",
        "@babel/helper-create-class-features-plugin": "^7.29.20",
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/helper-skip-transparent-expression-wrappers": "^7.29.17",
        "@babel/plugin-syntax-typescript": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-unicode-regex": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-unicode-regex/-/plugin-transform-unicode-regex-7.29.17.tgz",
      "integrity": "sha512-blvNpLZuO4qmj9oMakw/fDhiTxFUDmgR3kd07yRPIPDXR1cWBUdMeYs8amgAp5W4UUWgp5sJ0TODd71WNbAuHQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-create-regexp-features-plugin": "^7.29.17",
        "@babel/helper-plugin-utils": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/preset-typescript": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/preset-typescript/-/preset-typescript-7.29.17.tgz",
      "integrity": "sha512-ry3D6biT5YX41N65zAZshkDpuCY++34ueyVceTnqDL/x8Xt9byMsbDSkBgpTljS5HSsFx4TZmbTLq8xwCN1TBw==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.17",
        "@babel/helper-validator-option": "^7.29.17",
        "@babel/plugin-syntax-jsx": "^7.29.17",
        "@babel/plugin-transform-modules-commonjs": "^7.29.17",
        "@babel/plugin-transform-typescript": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/runtime": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/runtime/-/runtime-7.29.20.tgz",
      "integrity": "sha512-Q7uQeXR2XfuvErVZpkPQR71QDIuQ7jNCDgERD8JWLWyREcNj3MGHnt8DMstJPlCnwx5SwNcDsg7ZB/5GqcW+LQ==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/template": {
      "version": "7.29.17",
      "resolved": "https://registry.npmjs.org/@babel/template/-/template-7.29.17.tgz",
      "integrity": "sha512-D4nOLKOzIBwn7/Z78h3UPEwzFObmPVTukBJ9+63BijgMVeLj6mQ77FJb6YCZ4QBo6VjAk/yj4QnpKusTcBy6vA==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.17",
        "@babel/parser": "^7.29.17",
        "@babel/types": "^7.29.17"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/traverse": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/traverse/-/traverse-7.29.20.tgz",
      "integrity": "sha512-yJWBUn9KwtMmRXwyAd0fSntKcxke1Mre5zP58Img03DpZnp1Rz/w4OFAn0y/7Jz3EaaonB8ENwe68URV8d8Rhg==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.20",
        "@babel/generator": "^7.29.20",
        "@babel/helper-globals": "^7.29.17",
        "@babel/parser": "^7.29.20",
        "@babel/template": "^7.29.17",
        "@babel/types": "^7.29.20",
        "debug": "^4.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/types": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/types/-/types-7.29.20.tgz",
      "integrity": "sha512-Ba/6lOf3owPUZdMZL2e28M8VRCJ9MTC8Kni0sIdTAneihvp+frPRIuVDBMktmpx2Wpk74ZH7OYQ+SZq+KN58Kg==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-string-parser": "^7.29.20",
        "@babel/helper-validator-identifier": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@bcoe/v8-coverage": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@bcoe/v8-coverage/-/v8-coverage-0.2.3.tgz",
      "integrity": "sha512-0hYQ8SB4Db5zvZB4axdMHGwEaQjkZzFjQiN9LVYvIFB2nSUHW9tYpxWriPrWDASIxiaXax83REcLxuSdnGPZtw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@csstools/color-helpers": {
      "version": "5.1.0",
      "resolved": "https://registry.npmjs.org/@csstools/color-helpers/-/color-helpers-5.1.0.tgz",
      "integrity": "sha512-S11EXWJyy0Mz5SYvRmY8nJYTFFd1LCNV+7cXyAgQtOOuzb4EsgfqDufL+9esx72/eLhsRdGZwaldu/h+E4t4BA==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT-0",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@csstools/css-calc": {
      "version": "2.1.4",
      "resolved": "https://registry.npmjs.org/@csstools/css-calc/-/css-calc-2.1.4.tgz",
      "integrity": "sha512-3N8oaj+0juUw/1H3YwmDDJXCgTB1gKU6Hc/bB502u9zR0q2vd786XJH9QfrKIEgFlZmhZiq6epXl4rHqhzsIgQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "@csstools/css-parser-algorithms": "^3.0.5",
        "@csstools/css-tokenizer": "^3.0.4"
      }
    },
    "node_modules/@csstools/css-color-parser": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/@csstools/css-color-parser/-/css-color-parser-3.1.0.tgz",
      "integrity": "sha512-nbtKwh3a6xNVIp/VRuXV64yTKnb1IjTAEEh3irzS+HkKjAOYLTGNb9pmVNntZ8iVBHcWDA2Dof0QtPgFI1BaTA==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "@csstools/color-helpers": "^5.1.0",
        "@csstools/css-calc": "^2.1.4"
      },
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "@csstools/css-parser-algorithms": "^3.0.5",
        "@csstools/css-tokenizer": "^3.0.4"
      }
    },
    "node_modules/@csstools/css-parser-algorithms": {
      "version": "3.0.5",
      "resolved": "https://registry.npmjs.org/@csstools/css-parser-algorithms/-/css-parser-algorithms-3.0.5.tgz",
      "integrity": "sha512-DaDeUkXZKjdGhgYaHNJTV9pV7Y9B3b644jCLs9Upc3VeNGg6LWARAT6O+Q+/COo+2gg/bM5rhpMAtf70WqfBdQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "@csstools/css-tokenizer": "^3.0.4"
      }
    },
    "node_modules/@csstools/css-tokenizer": {
      "version": "3.0.4",
      "resolved": "https://registry.npmjs.org/@csstools/css-tokenizer/-/css-tokenizer-3.0.4.tgz",
      "integrity": "sha512-Vd/9EVDiu6PPJt9yAh6roZP6El1xHrdvIVGjyBsHR0RYwNHgL7FJPyIIW4fANJNG6FtyZfvlRPpFI4ZM/lubvw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@expo/code-signing-certificates": {
      "version": "0.0.7",
      "resolved": "https://registry.npmjs.org/@expo/code-signing-certificates/-/code-signing-certificates-0.0.7.tgz",
      "integrity": "sha512-zP0tnfqrFFRL8INtOaQ6XwEYfdIpIH9vrEo7y0bHQGQa50z4/QWXE5CI4nRUHxqFW4MVWOwXFg1hom1aAZHNkQ==",
      "license": "MIT",
      "dependencies": {
        "node-forge": "^1.4.0"
      },
      "engines": {
        "node": ">=22.13.0"
      }
    },
    "node_modules/@expo/config": {
      "version": "58.0.13",
      "resolved": "https://registry.npmjs.org/@expo/config/-/config-58.0.13.tgz",
      "integrity": "sha512-/6TFc+/VyI27/rVdZX9BLYWMUzBtbQO/9Fs8JDVNVs9QrW7wqpftsX79xtPOnPc+z3UVhy1zGlUtuqt5rkCZqQ==",
      "license": "MIT",
      "dependencies": {
        "@expo/config-plugins": "~58.0.14",
        "@expo/config-types": "^58.0.3",
        "@expo/json-file": "^11.2.1",
        "@expo/platforms": "^58.0.1",
        "@expo/require-utils": "^58.0.6",
        "resolve-workspace-root": "^2.0.0",
        "semver": "^7.7.4",
        "slugify": "^1.3.4"
      }
    },
    "node_modules/@expo/config-plugins": {
      "version": "58.0.14",
      "resolved": "https://registry.npmjs.org/@expo/config-plugins/-/config-plugins-58.0.14.tgz",
      "integrity": "sha512-2R96Wy16bE3tty+LibRcYQf/0EuX1UvlmdlQfcsE1YuGiBzjAAX0pUATzys+J8+V7iSmohRITAWNOrjR/42yFQ==",
      "license": "MIT",
      "dependencies": {
        "@expo/config-types": "^58.0.3",
        "@expo/json-file": "~11.2.1",
        "@expo/plist": "^0.10.2",
        "@expo/require-utils": "^58.0.6",
        "@expo/sdk-runtime-versions": "^1.0.1",
        "chalk": "^4.1.2",
        "debug": "^4.3.5",
        "semver": "^7.7.4",
        "slugify": "^1.6.6",
        "tinyglobby": "^0.2.15",
        "xcode": "^4.0.0",
        "xml2js": "0.6.0"
      }
    },
    "node_modules/@expo/config-plugins/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@expo/config-types": {
      "version": "58.0.3",
      "resolved": "https://registry.npmjs.org/@expo/config-types/-/config-types-58.0.3.tgz",
      "integrity": "sha512-wyfrwkTT/hQHzwyqkXkngKxoOa8L6ovsTP4h/UukS1mTmssee5et6HOPoN5RtawdJPnm5JO28f//C/wXlpka8Q==",
      "license": "MIT"
    },
    "node_modules/@expo/config/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@expo/devcert": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/@expo/devcert/-/devcert-1.2.2.tgz",
      "integrity": "sha512-wz1YedXwdNbYqk/PRr34vixnuw1+l6uSwmPXUj649cot5iYNccb2zIOnK7Nonb1Pfd/dxAY6CvU6KM3uSdxC7A==",
      "license": "MIT",
      "dependencies": {
        "@expo/sudo-prompt": "^9.3.1",
        "debug": "^3.1.0"
      }
    },
    "node_modules/@expo/devcert/node_modules/debug": {
      "version": "3.2.7",
      "resolved": "https://registry.npmjs.org/debug/-/debug-3.2.7.tgz",
      "integrity": "sha512-CFjzYYAi4ThfiQvizrFQevTTXHtnCqWfe7x1AhgEscTz6ZbLbfoLRLPugTQyBth6f8ZERVUSyWHFD/7Wu4t1XQ==",
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.1"
      }
    },
    "node_modules/@expo/devtools": {
      "version": "58.0.2",
      "resolved": "https://registry.npmjs.org/@expo/devtools/-/devtools-58.0.2.tgz",
      "integrity": "sha512-WBj/K+vv8JPSmY70ennL04YYOHkpEsGGkfuVY9lfv4XO7Qhbt5qz4q6W7maME194I5oGcimRMigUFfWNkBe90w==",
      "license": "MIT",
      "dependencies": {
        "chalk": "^4.1.2"
      },
      "peerDependencies": {
        "expo": "*",
        "react": "*",
        "react-native": "*"
      },
      "peerDependenciesMeta": {
        "expo": {
          "optional": true
        },
        "react": {
          "optional": true
        },
        "react-native": {
          "optional": true
        }
      }
    },
    "node_modules/@expo/dom-webview": {
      "version": "58.0.2",
      "resolved": "https://registry.npmjs.org/@expo/dom-webview/-/dom-webview-58.0.2.tgz",
      "integrity": "sha512-bLkREoP7qL3rEuzxP60xG+TjdPoGjbnZfxkvYo5imJxGWfKMOf7x962W06Pu+WWAr4gcDRk16iA+Clg8D0zjCg==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*",
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/@expo/env": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@expo/env/-/env-2.6.0.tgz",
      "integrity": "sha512-pSNESQU0IGhLs/A3QlNPoh/acb1vWU7N721OjaIm3JT8yzgZymIM/m4x2y73YwpEtqgwWsCl6+japtq2PtXIPw==",
      "license": "MIT",
      "dependencies": {
        "chalk": "^4.0.0",
        "debug": "^4.3.4"
      },
      "engines": {
        "node": ">=20.12.0"
      }
    },
    "node_modules/@expo/fingerprint": {
      "version": "0.22.0",
      "resolved": "https://registry.npmjs.org/@expo/fingerprint/-/fingerprint-0.22.0.tgz",
      "integrity": "sha512-1ezPuF3rjCoKO0AADfx+ia260UZxKHuLMt+B+Q+asmA/hW/dcwUNt4gDMWIFUB6mKmWRYUwBtVcafrFZZgOXbw==",
      "license": "MIT",
      "dependencies": {
        "@expo/env": "^2.6.0",
        "@expo/spawn-async": "^1.8.0",
        "arg": "^5.0.2",
        "chalk": "^4.1.2",
        "debug": "^4.3.4",
        "ignore": "^5.3.1",
        "minimatch": "^10.2.6",
        "resolve-from": "^5.0.0",
        "semver": "^7.7.4"
      },
      "bin": {
        "fingerprint": "bin/cli.js"
      }
    },
    "node_modules/@expo/fingerprint/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@expo/image-utils": {
      "version": "0.12.7",
      "resolved": "https://registry.npmjs.org/@expo/image-utils/-/image-utils-0.12.7.tgz",
      "integrity": "sha512-fuiRQxvvkbj932BamtYh1UKuyRJ5tXBJ3XxpGm5pT4zzynPmygd3RtOQrzIhcsIZGcG6i1n+KvrszYRnk3evqQ==",
      "license": "MIT",
      "dependencies": {
        "@expo/require-utils": "^58.0.6",
        "@expo/spawn-async": "^1.8.0",
        "chalk": "^4.0.0",
        "jimp-compact": "0.16.1",
        "parse-png": "^2.1.0",
        "semver": "^7.7.4"
      }
    },
    "node_modules/@expo/image-utils/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@expo/inline-modules": {
      "version": "0.2.11",
      "resolved": "https://registry.npmjs.org/@expo/inline-modules/-/inline-modules-0.2.11.tgz",
      "integrity": "sha512-H+ajCjJfEZHGBt8PeeZyk/368DeQ2ASoBNk9v8/sDAYmoFZ+2UB+xPDHQ7uQx+PYm7oBMOXLrG42HramHX7d7Q==",
      "license": "MIT",
      "dependencies": {
        "@expo/config-plugins": "~58.0.14"
      }
    },
    "node_modules/@expo/json-file": {
      "version": "11.2.1",
      "resolved": "https://registry.npmjs.org/@expo/json-file/-/json-file-11.2.1.tgz",
      "integrity": "sha512-UPhKoFCj8BcwgLB1rKQ1CuR/REITnZLiqxHEHOeH1tPsdXcHGtUDh0P5bLbr7oU0nKVdtJ5rzyKx8jniMQdESQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.20.0",
        "json5": "^2.2.3"
      }
    },
    "node_modules/@expo/local-build-cache-provider": {
      "version": "58.0.13",
      "resolved": "https://registry.npmjs.org/@expo/local-build-cache-provider/-/local-build-cache-provider-58.0.13.tgz",
      "integrity": "sha512-bqmBvCdc51IfXt4t3jp4p7UN/ff0PulhHSPAxGbyjqs6SfXd4getX2vXao9ghAUWMa/xmScfzUMEv9s5kTgEUQ==",
      "license": "MIT",
      "dependencies": {
        "@expo/config": "~58.0.13",
        "chalk": "^4.1.2"
      }
    },
    "node_modules/@expo/log-box": {
      "version": "58.0.16",
      "resolved": "https://registry.npmjs.org/@expo/log-box/-/log-box-58.0.16.tgz",
      "integrity": "sha512-4/0NuTxzegCMlvCCkueKGSeaYDCN044nmnV6ST7BlhH57DOAr6amCbBU6g5h0gU//qKF8SheuaXN6IPUR/sJBQ==",
      "license": "MIT",
      "dependencies": {
        "@expo/dom-webview": "^58.0.2",
        "@expo/log-box-utils": "^58.0.2",
        "anser": "^1.4.9",
        "stacktrace-parser": "^0.1.10"
      },
      "peerDependencies": {
        "@expo/dom-webview": "^58.0.2",
        "expo": "*",
        "react": "*",
        "react-native": "*"
      },
      "peerDependenciesMeta": {
        "expo": {
          "optional": true
        }
      }
    },
    "node_modules/@expo/log-box-utils": {
      "version": "58.0.2",
      "resolved": "https://registry.npmjs.org/@expo/log-box-utils/-/log-box-utils-58.0.2.tgz",
      "integrity": "sha512-My8Lwe9FU/yDwwzqwi5LN2rzzDcJqIAZKrD9f0XHZEKz/FQnWJYdt1rsV7+RwqMGeGq2XsxTCVT1ggTCOvumxw==",
      "license": "MIT"
    },
    "node_modules/@expo/metro": {
      "version": "58.1.1",
      "resolved": "https://registry.npmjs.org/@expo/metro/-/metro-58.1.1.tgz",
      "integrity": "sha512-E6qS+VoW0ENoND+1EYV+LGvflXwFgWB7ZoyQj7o6jdTl1NlpmWf4Jz/Qeu1yrmNd2CEuUQlxOTjJ44J32oqSFQ==",
      "license": "MIT",
      "dependencies": {
        "metro": "0.88.2",
        "metro-babel-transformer": "0.88.2",
        "metro-cache": "0.88.2",
        "metro-cache-key": "0.88.2",
        "metro-config": "0.88.2",
        "metro-core": "0.88.2",
        "metro-file-map": "0.88.2",
        "metro-minify-terser": "0.88.2",
        "metro-resolver": "0.88.2",
        "metro-runtime": "0.88.2",
        "metro-source-map": "0.88.2",
        "metro-symbolicate": "0.88.2",
        "metro-transform-plugins": "0.88.2",
        "metro-transform-worker": "0.88.2"
      }
    },
    "node_modules/@expo/metro-config": {
      "version": "58.0.28",
      "resolved": "https://registry.npmjs.org/@expo/metro-config/-/metro-config-58.0.28.tgz",
      "integrity": "sha512-Ge8bMF3E0whyX3m7xZ5m25ttM2VR0joGrbeQgVD7C+cQPZkNSHz7bu85Hk0SNWcVNSLu0Xs2OUxQrHGjND4BkA==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.20.0",
        "@babel/core": "^7.20.0",
        "@babel/generator": "^7.20.5",
        "@expo/config": "~58.0.13",
        "@expo/env": "~2.6.0",
        "@expo/json-file": "~11.2.1",
        "@expo/metro": "~58.1.1",
        "@expo/platforms": "^58.0.1",
        "@expo/require-utils": "^58.0.6",
        "@expo/spawn-async": "^1.8.0",
        "@jridgewell/gen-mapping": "^0.3.13",
        "@jridgewell/remapping": "^2.3.5",
        "@jridgewell/sourcemap-codec": "^1.5.5",
        "@jridgewell/trace-mapping": "^0.3.31",
        "@react-native/js-polyfills": "0.88.2",
        "2g": "^1.0.1",
        "browserslist": "^4.25.0",
        "chalk": "^4.1.0",
        "debug": "^4.3.2",
        "flow-parser": "^0.340.0",
        "jsc-safe-url": "^0.2.4",
        "lightningcss": "^1.30.1",
        "noxcturnal": "^0.2.3",
        "picomatch": "^4.0.4",
        "postcss": "^8.5.23",
        "resolve-from": "^5.0.0",
        "tinyglobby": "^0.2.15"
      },
      "peerDependencies": {
        "expo": "*"
      },
      "peerDependenciesMeta": {
        "expo": {
          "optional": true
        }
      }
    },
    "node_modules/@expo/metro-config/node_modules/flow-estree": {
      "version": "0.340.0",
      "resolved": "https://registry.npmjs.org/flow-estree/-/flow-estree-0.340.0.tgz",
      "integrity": "sha512-LpYdzPWHsfDAc5nNmVrUPLo8UedFkJqogIxNyVO19tG7qBhvNwjs+Oo4TfWB+2Qa4arFevu3vdbxR5tfWps53g==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@expo/metro-config/node_modules/flow-parser": {
      "version": "0.340.0",
      "resolved": "https://registry.npmjs.org/flow-parser/-/flow-parser-0.340.0.tgz",
      "integrity": "sha512-zB1DgZcBVes/hHj/upWKLhukHAIkj+6g2o0yVnxCxS1Wyi/YLX513w8XpFLJ7/LUrbSE7CIHJAEZ94smHujt9Q==",
      "license": "MIT",
      "dependencies": {
        "flow-estree": "0.340.0"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/@expo/metro-file-map": {
      "version": "58.0.10",
      "resolved": "https://registry.npmjs.org/@expo/metro-file-map/-/metro-file-map-58.0.10.tgz",
      "integrity": "sha512-GMG9/aKPNsm+NVSlOAPWYOwbOE+zpP3E6R0hGVNCAO+ZSiiEPvdKaL3JdmNIL3Y/AzjD8GLXm0sIJG1ndWEdwg==",
      "license": "MIT",
      "dependencies": {
        "2g": "^1.0.1",
        "debug": "^4.3.4",
        "fb-watchman": "^2.0.2",
        "invariant": "^2.2.4",
        "jest-worker": "^29.7.0"
      }
    },
    "node_modules/@expo/modules-macros-linux-arm64": {
      "version": "0.33.0",
      "resolved": "https://registry.npmjs.org/@expo/modules-macros-linux-arm64/-/modules-macros-linux-arm64-0.33.0.tgz",
      "integrity": "sha512-5F4L/IJThOBq3oRo9NB5BI4+Od8K2YDTbU+2IHgsnXsrTc5icQtOlLwHOEfExghjo0PHCXGap4zprfOKvtANxw==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@expo/modules-macros-linux-x64": {
      "version": "0.33.0",
      "resolved": "https://registry.npmjs.org/@expo/modules-macros-linux-x64/-/modules-macros-linux-x64-0.33.0.tgz",
      "integrity": "sha512-G3kxfmMpH7BDtoeBVeJA4vh5O3kQ3wmjmSfDremRBWENHKwHJXTOsyerLQqkJC39oPKCuXgXhzvp+/5qy+DyvA==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@expo/modules-macros-win32-arm64": {
      "version": "0.33.0",
      "resolved": "https://registry.npmjs.org/@expo/modules-macros-win32-arm64/-/modules-macros-win32-arm64-0.33.0.tgz",
      "integrity": "sha512-sAYEhKqywo+38UcWt1KLNzJkSkpba4HYybSSZfpFsoA28/MCBupFZggkbU/E9z81fZeuiWVA2Ote1fp8ogqRAA==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@expo/modules-macros-win32-x64": {
      "version": "0.33.0",
      "resolved": "https://registry.npmjs.org/@expo/modules-macros-win32-x64/-/modules-macros-win32-x64-0.33.0.tgz",
      "integrity": "sha512-O7tmET8ehVpmocxpVUlXkV9yfKCNo3uKvpN7wNyWcJlEIM6xo+WZuN4RDtndExI6CE5wn8Io608US+BYtrE9+w==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@expo/osascript": {
      "version": "2.8.1",
      "resolved": "https://registry.npmjs.org/@expo/osascript/-/osascript-2.8.1.tgz",
      "integrity": "sha512-SCi+6q6uOkGhiAn6AIP/OPFgaIq/iKD2oYpnAOg2rShHStJ8ey7wyT127RbOaZXmlcY/62rHOX1WiiMnD8u/BA==",
      "license": "MIT",
      "dependencies": {
        "@expo/spawn-async": "^1.8.0"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/@expo/package-manager": {
      "version": "1.14.2",
      "resolved": "https://registry.npmjs.org/@expo/package-manager/-/package-manager-1.14.2.tgz",
      "integrity": "sha512-sftl0eRVVCarI6grMdjAB3jX2pX1Mt3cdSnajlXS4QyeDkaKRM/ntBy6dcagj1VL0+cEfEqctlyvinmlZdNubg==",
      "license": "MIT",
      "dependencies": {
        "@expo/json-file": "^11.2.1",
        "@expo/spawn-async": "^1.8.0",
        "chalk": "^4.0.0",
        "npm-package-arg": "^11.0.0",
        "ora": "^3.4.0",
        "resolve-workspace-root": "^2.0.0"
      }
    },
    "node_modules/@expo/platforms": {
      "version": "58.0.1",
      "resolved": "https://registry.npmjs.org/@expo/platforms/-/platforms-58.0.1.tgz",
      "integrity": "sha512-KtLrtAvpShq16l9lTxd2fZSjULxcGxXrJTHA31iUVqrc+Af7aTAJW4ZB3yQBgi/w+kSb6BB/CG9RXI0ohbMm6g==",
      "license": "MIT"
    },
    "node_modules/@expo/plist": {
      "version": "0.10.2",
      "resolved": "https://registry.npmjs.org/@expo/plist/-/plist-0.10.2.tgz",
      "integrity": "sha512-kaCDdGLtezkt5s1w7iCaISNJ+RkNac/1yBYYE8XyXLSJu3czGHZKzJGQ8fFOrpEGm6GdlIHFpzVeiF01ZVyHyg==",
      "license": "MIT",
      "dependencies": {
        "@xmldom/xmldom": "^0.8.8",
        "xmlbuilder": "^15.1.1"
      }
    },
    "node_modules/@expo/prebuild-config": {
      "version": "58.0.21",
      "resolved": "https://registry.npmjs.org/@expo/prebuild-config/-/prebuild-config-58.0.21.tgz",
      "integrity": "sha512-FFM5R2LbcIww0+eBVpT/Ba3Wh/nOEDOMgGXRJdoQZVUfkZXyPA2pWvhOzWD2Ze6mDZG1aDEEiaeyJZ92d3pRMQ==",
      "license": "MIT",
      "dependencies": {
        "@expo/config": "~58.0.13",
        "@expo/config-plugins": "~58.0.14",
        "@expo/config-types": "^58.0.3",
        "@expo/image-utils": "^0.12.7",
        "@expo/json-file": "^11.2.1",
        "@react-native/normalize-colors": "0.88.1",
        "debug": "^4.3.1",
        "expo-modules-autolinking": "~58.1.0",
        "resolve-from": "^5.0.0",
        "semver": "^7.7.4"
      }
    },
    "node_modules/@expo/prebuild-config/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@expo/require-utils": {
      "version": "58.0.6",
      "resolved": "https://registry.npmjs.org/@expo/require-utils/-/require-utils-58.0.6.tgz",
      "integrity": "sha512-k9Ce7indjY3+nRBNT6wKw7NghN7pP6WhFnYNjuDiAypwjtVgaZHpD9fo0/g3/emDUpM6ebl8Ekz/teyUGfD9og==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.20.0",
        "@babel/core": "^7.25.2",
        "@babel/plugin-transform-modules-commonjs": "^7.24.8"
      },
      "peerDependencies": {
        "typescript": "^5.0.0 || ^5.0.0-0 || ^6.0.0 || ^7.0.0"
      },
      "peerDependenciesMeta": {
        "typescript": {
          "optional": true
        }
      }
    },
    "node_modules/@expo/router-server": {
      "version": "58.0.28",
      "resolved": "https://registry.npmjs.org/@expo/router-server/-/router-server-58.0.28.tgz",
      "integrity": "sha512-KdXO7HE7LGKeiMgssfI//WnbfqVaPkQtREt+5oI5JodlhG74gvqPZ7Jv22LAJkBndLVK+mdQnf2ebDtusLZirg==",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.3.4"
      },
      "peerDependencies": {
        "@expo/metro-runtime": "^58.0.19",
        "expo": "*",
        "expo-constants": "^58.0.16",
        "expo-font": "^58.0.12",
        "expo-router": "*",
        "expo-server": "^58.1.2",
        "react": "*",
        "react-dom": "*",
        "react-server-dom-webpack": "~19.0.1 || ~19.1.2 || ~19.2.1 || ~19.3.0"
      },
      "peerDependenciesMeta": {
        "@expo/metro-runtime": {
          "optional": true
        },
        "expo-router": {
          "optional": true
        },
        "react-dom": {
          "optional": true
        },
        "react-server-dom-webpack": {
          "optional": true
        }
      }
    },
    "node_modules/@expo/schema-utils": {
      "version": "58.0.3",
      "resolved": "https://registry.npmjs.org/@expo/schema-utils/-/schema-utils-58.0.3.tgz",
      "integrity": "sha512-DwoMEpT3H+r1lU+YUEP10UcUW7sDKmfvgE7oA+zQeuGyi0XxDSDgRZUUZ5nOGp+lymmTicoIUKkoN7rByuI04g==",
      "license": "MIT"
    },
    "node_modules/@expo/sdk-runtime-versions": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/@expo/sdk-runtime-versions/-/sdk-runtime-versions-1.0.1.tgz",
      "integrity": "sha512-kvisefkhxu8Fm/4M8G6DEqUaigrXfrSOm2lFw7hsk/nq0zchcp6B4wSk8rlheHY8FRi5iHxKtoVMGY/3M6h04A==",
      "license": "MIT"
    },
    "node_modules/@expo/spawn-async": {
      "version": "1.8.0",
      "resolved": "https://registry.npmjs.org/@expo/spawn-async/-/spawn-async-1.8.0.tgz",
      "integrity": "sha512-eb9xxd/LbuEGSdua4NumCu/McVB9EM+F/JxB9pWgnERw4HQ9XyTNH1KapG6oqLWR8TuRK2LQfzJlmNi94CVobw==",
      "license": "MIT",
      "dependencies": {
        "cross-spawn": "^7.0.6"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/@expo/sudo-prompt": {
      "version": "9.3.2",
      "resolved": "https://registry.npmjs.org/@expo/sudo-prompt/-/sudo-prompt-9.3.2.tgz",
      "integrity": "sha512-HHQigo3rQWKMDzYDLkubN5WQOYXJJE2eNqIQC2axC2iO3mHdwnIR7FgZVvHWtBwAdzBgAP0ECp8KqS8TiMKvgw==",
      "license": "MIT"
    },
    "node_modules/@expo/ws-tunnel": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/@expo/ws-tunnel/-/ws-tunnel-2.1.2.tgz",
      "integrity": "sha512-rL1m6Foo2nsgjT2FTXGJv29ctNopCfNxiP1TRntI4ZJt2+CVAi4S91+9eRHyoBdp/0sAM9XGFEt5poVaiHPziQ==",
      "license": "MIT",
      "dependencies": {
        "2g": "^1.0.1",
        "fetch-nodeshim": "^0.4.12"
      },
      "peerDependencies": {
        "ws": "^8.0.0"
      }
    },
    "node_modules/@expo/xcpretty": {
      "version": "4.4.7",
      "resolved": "https://registry.npmjs.org/@expo/xcpretty/-/xcpretty-4.4.7.tgz",
      "integrity": "sha512-EbxYllZ7/ozONVZd425cm4XnolfW+AmSFT5aP7Jdno6oc3WrYQcHz2CO20z/2rwWwYgztmV2PXvYH+BQ8YFjqg==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.20.0",
        "chalk": "^4.1.0",
        "js-yaml": "^4.1.0"
      },
      "bin": {
        "excpretty": "build/cli.js"
      }
    },
    "node_modules/@expo/xcpretty/node_modules/argparse": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/argparse/-/argparse-2.0.1.tgz",
      "integrity": "sha512-8+9WqebbFzpX9OR+Wa6O29asIogeRMzcGtAINdpMHHyAg10f05aSFVBbcEqGf/PXw1EjAZ+q2/bEBg3DvurK3Q==",
      "license": "Python-2.0"
    },
    "node_modules/@expo/xcpretty/node_modules/js-yaml": {
      "version": "4.3.3",
      "resolved": "https://registry.npmjs.org/js-yaml/-/js-yaml-4.3.3.tgz",
      "integrity": "sha512-Ba8qCsNXxvfnGJyExbqwstn5IFwq8XC2HkzWmJasttDy0B+wDPhZ6CfwcSpSUcgjChic8VBPQG0yumFhofT0rQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/puzrin"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/nodeca"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "argparse": "^2.0.1"
      },
      "bin": {
        "js-yaml": "bin/js-yaml.js"
      }
    },
    "node_modules/@isaacs/cliui": {
      "version": "8.0.2",
      "resolved": "https://registry.npmjs.org/@isaacs/cliui/-/cliui-8.0.2.tgz",
      "integrity": "sha512-O8jcjabXaleOG9DQ0+ARXWZBTfnP4WNAqzuiJK7ll44AmxGKv/J2M4TPjxjY3znBCfvBXFzucm1twdyFybFqEA==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "string-width": "^5.1.2",
        "string-width-cjs": "npm:string-width@^4.2.0",
        "strip-ansi": "^7.0.1",
        "strip-ansi-cjs": "npm:strip-ansi@^6.0.1",
        "wrap-ansi": "^8.1.0",
        "wrap-ansi-cjs": "npm:wrap-ansi@^7.0.0"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/@isaacs/cliui/node_modules/ansi-regex": {
      "version": "6.6.0",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-6.6.0.tgz",
      "integrity": "sha512-XZ5apbzreCbXSKwPjJstu8R0zOi247w3XYwWxtwBXgpZrCyc1Ka7p9/xY0A9/diMewmHbEKz+FIraWaEWjlN5g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-regex?sponsor=1"
      }
    },
    "node_modules/@isaacs/cliui/node_modules/ansi-styles": {
      "version": "6.2.3",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-6.2.3.tgz",
      "integrity": "sha512-4Dj6M28JB+oAH8kFkTLUo+a2jwOFkuqb3yucU0CANcRRUbxS0cP0nZYCGjcc3BNXwRIsUVmDGgzawme7zvJHvg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/@isaacs/cliui/node_modules/emoji-regex": {
      "version": "9.2.2",
      "resolved": "https://registry.npmjs.org/emoji-regex/-/emoji-regex-9.2.2.tgz",
      "integrity": "sha512-L18DaJsXSUk2+42pv8mLs5jJT2hqFkFE4j21wOmgbUqsZ2hL72NsUU785g9RXgo3s0ZNgVl42TiHp3ZtOv/Vyg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@isaacs/cliui/node_modules/string-width": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/string-width/-/string-width-5.1.2.tgz",
      "integrity": "sha512-HnLOCR3vjcY8beoNLtcjZ5/nxn2afmME6lhrDrebokqMap+XbeW8n9TXpPDOqdGK5qcI3oT0GKTW6wC7EMiVqA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "eastasianwidth": "^0.2.0",
        "emoji-regex": "^9.2.2",
        "strip-ansi": "^7.0.1"
      },
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/@isaacs/cliui/node_modules/strip-ansi": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-7.2.0.tgz",
      "integrity": "sha512-yDPMNjp4WyfYBkHnjIRLfca1i6KMyGCtsVgoKe/z1+6vukgaENdgGBZt+ZmKPc4gavvEZ5OgHfHdrazhgNyG7w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^6.2.2"
      },
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/strip-ansi?sponsor=1"
      }
    },
    "node_modules/@isaacs/cliui/node_modules/wrap-ansi": {
      "version": "8.1.0",
      "resolved": "https://registry.npmjs.org/wrap-ansi/-/wrap-ansi-8.1.0.tgz",
      "integrity": "sha512-si7QWI6zUMq56bESFvagtmzMdGOtoxfR+Sez11Mobfc7tm+VkUckk9bW2UeffTGVUbOksxmSw0AA2gs8g71NCQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^6.1.0",
        "string-width": "^5.0.1",
        "strip-ansi": "^7.0.1"
      },
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/wrap-ansi?sponsor=1"
      }
    },
    "node_modules/@isaacs/ttlcache": {
      "version": "1.4.1",
      "resolved": "https://registry.npmjs.org/@isaacs/ttlcache/-/ttlcache-1.4.1.tgz",
      "integrity": "sha512-RQgQ4uQ+pLbqXfOmieB91ejmLwvSgv9nLx6sT6sD83s7umBypgg+OIBOBbEUiJXrfpnp9j0mRhYYdzp9uqq3lA==",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/@istanbuljs/load-nyc-config": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/@istanbuljs/load-nyc-config/-/load-nyc-config-1.1.0.tgz",
      "integrity": "sha512-VjeHSlIzpv/NyD3N0YuHfXOPDIixcA1q2ZV98wsMqcYlPmv2n3Yb2lYP9XMElnaFVXg5A7YLTeLu6V84uQDjmQ==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "camelcase": "^5.3.1",
        "find-up": "^4.1.0",
        "get-package-type": "^0.1.0",
        "js-yaml": "^3.13.1",
        "resolve-from": "^5.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@istanbuljs/schema": {
      "version": "0.1.6",
      "resolved": "https://registry.npmjs.org/@istanbuljs/schema/-/schema-0.1.6.tgz",
      "integrity": "sha512-+Sg6GCR/wy1oSmQDFq4LQDAhm3ETKnorxN+y5nbLULOR3P0c14f2Wurzj3/xqPXtasLFfHd5iRFQ7AJt4KH2cw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@jest/console": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/console/-/console-30.5.2.tgz",
      "integrity": "sha512-e8sQC4pCMHPBrPX7Hk8TJr+DM5dkUnImSTNag8SEWFAFAF6xIz4AJvCKapnrdHnZxep4bxw4PhG+ZbimYBMyKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "jest-message-util": "30.5.1",
        "jest-util": "30.5.1",
        "slash": "^3.0.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/console/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/console/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/console/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/console/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@jest/console/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/core/-/core-30.5.2.tgz",
      "integrity": "sha512-/jqvFWoJF7LV1a6AUpYMbMm+2yIYsHJfR474H0SCzr9k8tnO/jl9wRg6zSG6lxgf6EozNlCG4amFzWsbZSvvZA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/console": "30.5.2",
        "@jest/pattern": "30.5.0",
        "@jest/reporters": "30.5.2",
        "@jest/test-result": "30.5.2",
        "@jest/transform": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "ansi-escapes": "^4.3.2",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "exit-x": "^0.2.2",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.11",
        "jest-changed-files": "30.5.1",
        "jest-config": "30.5.2",
        "jest-haste-map": "30.5.1",
        "jest-message-util": "30.5.1",
        "jest-regex-util": "30.5.0",
        "jest-resolve": "30.5.1",
        "jest-resolve-dependencies": "30.5.2",
        "jest-runner": "30.5.2",
        "jest-runtime": "30.5.2",
        "jest-snapshot": "30.5.2",
        "jest-util": "30.5.1",
        "jest-validate": "30.5.1",
        "jest-watcher": "30.5.2",
        "pretty-format": "30.5.1",
        "slash": "^3.0.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "node-notifier": "^8.0.1 || ^9.0.0 || ^10.0.0"
      },
      "peerDependenciesMeta": {
        "node-notifier": {
          "optional": true
        }
      }
    },
    "node_modules/@jest/core/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/@jest/transform": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/transform/-/transform-30.5.2.tgz",
      "integrity": "sha512-LBGwmaE886C41jDZ65eqR1YbXM7642MK3ZhTowZd5+xDlrDLuf4ePuDdDmVSvcr8NTVJ3MqxLkMbUCzuigUaoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@jest/types": "30.5.1",
        "@jridgewell/trace-mapping": "^0.3.31",
        "babel-plugin-istanbul": "^8.0.0",
        "chalk": "^4.1.2",
        "convert-source-map": "^2.0.0",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "pirates": "^4.0.7",
        "slash": "^3.0.0",
        "write-file-atomic": "^5.0.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/core/node_modules/babel-plugin-istanbul": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-istanbul/-/babel-plugin-istanbul-8.0.0.tgz",
      "integrity": "sha512-18wCskrN3DgbuBmp1gr7LBGT8xdz5xhQQqFvFhVxbkl8VBCrMKQ2YtqBWtUal1Zrc1HTuX0011+Brjw78TCFkg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "workspaces": [
        "test/babel-8"
      ],
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.0.0",
        "@istanbuljs/load-nyc-config": "^1.0.0",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-instrument": "^6.0.2",
        "test-exclude": "^7.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@jest/core/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/core/node_modules/brace-expansion": {
      "version": "2.1.8",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-2.1.8.tgz",
      "integrity": "sha512-BnlDzDYQoplTsZSvPi86CNzmbcb07X8ufR8fk1zivaiEJlXJkiq1MQyDCVmlWcsWbj6aWXqHnrwwevbrm/Saig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/camelcase": {
      "version": "6.3.0",
      "resolved": "https://registry.npmjs.org/camelcase/-/camelcase-6.3.0.tgz",
      "integrity": "sha512-Gmy6FhYlCY7uOElZUSbxo2UCDH8owEk996gkbrpsgGtrJLM3J7jGxl9Ic7Qwwj4ivOE5AWZWRMecDdF7hqGjFA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/@jest/core/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@jest/core/node_modules/glob": {
      "version": "10.5.0",
      "resolved": "https://registry.npmjs.org/glob/-/glob-10.5.0.tgz",
      "integrity": "sha512-DfXN8DfhJ7NH3Oe7cFmu3NCu1wKbkReJ8TorzSAFbSKrlNaQSKfIzqYqVY8zlbs2NLBbWpRiU52GX2PbaBVNkg==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "foreground-child": "^3.1.0",
        "jackspeak": "^3.1.2",
        "minimatch": "^9.0.4",
        "minipass": "^7.1.2",
        "package-json-from-dist": "^1.0.0",
        "path-scurry": "^1.11.1"
      },
      "bin": {
        "glob": "dist/esm/bin.mjs"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/core/node_modules/glob/node_modules/minimatch": {
      "version": "9.0.9",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-9.0.9.tgz",
      "integrity": "sha512-OBwBN9AL4dqmETlpS2zasx+vTeWclWzkblfZk7KTA5j3jeOONz/tRCnZomUyvNg83wL5Zv9Ss6HMJXAgL8R2Yg==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^2.0.2"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/core/node_modules/istanbul-lib-instrument": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/istanbul-lib-instrument/-/istanbul-lib-instrument-6.0.3.tgz",
      "integrity": "sha512-Vtgk7L/R2JHyyGW07spoFlB8/lpjiOLTjMdms6AFMraYt3BaJauod/NGrfnVG/y4Ix1JEuMRPDPEj2ua+zz1/Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@babel/core": "^7.23.9",
        "@babel/parser": "^7.23.9",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-coverage": "^3.2.0",
        "semver": "^7.5.4"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@jest/core/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/jest-validate": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-validate/-/jest-validate-30.5.1.tgz",
      "integrity": "sha512-i/buJ56wTpxihE93hQYNMfdOThS87+HGvLZzZJmU4xggPcdTYQq051iwALLCHp3q+SkCGH+EFejQZz5EbBSkkg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "@jest/types": "30.5.1",
        "camelcase": "^6.3.0",
        "chalk": "^4.1.2",
        "leven": "^3.1.0",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/core/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@jest/core/node_modules/signal-exit": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-4.1.0.tgz",
      "integrity": "sha512-bzyZ1e88w9O1iNJbKnOlvYTrWPDl46O1bG0D3XInv+9tkPrxrN8jUUTiFlDkkmKWgn1M6CfIA13SuGqOa9Korw==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/core/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/@jest/core/node_modules/test-exclude": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/test-exclude/-/test-exclude-7.0.2.tgz",
      "integrity": "sha512-u9E6A+ZDYdp7a4WnarkXPZOx8Ilz46+kby6p1yZ8zsGTz9gYa6FIS7lj2oezzNKmtdyyJNNmmXDppga5GB7kSw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "@istanbuljs/schema": "^0.1.2",
        "glob": "^10.4.1",
        "minimatch": "^10.2.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@jest/core/node_modules/write-file-atomic": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/write-file-atomic/-/write-file-atomic-5.0.1.tgz",
      "integrity": "sha512-+QU2zd6OTD8XWIJCbffaiQeH9U73qIqafo1x6V1snCWYGJf6cVE0cDR4D8xRzcEnfI21IFrUPzPGtcPf8AC+Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "imurmurhash": "^0.1.4",
        "signal-exit": "^4.0.1"
      },
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/create-cache-key-function": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/@jest/create-cache-key-function/-/create-cache-key-function-29.7.0.tgz",
      "integrity": "sha512-4QqS3LY5PBmTRHj9sAg1HLoPzqAI0uOX6wI/TRqHIcOxlFidy6YEmCQJk6FSZjNLGCeubDMfmkWL+qaLKhSGQA==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/types": "^29.6.3"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/diff-sequences": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/diff-sequences/-/diff-sequences-30.5.0.tgz",
      "integrity": "sha512-OsqBjHXCn8cadasoAZBP6nWYvMsRhpMzGXTpxJ5aO04NlbdhIz+FVe3q49l0AwVhsz/cEmIpBes6gAFl1/dWQg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/environment": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-29.7.0.tgz",
      "integrity": "sha512-aQIfHDq33ExsN4jP1NWGXhxgQ/wixs60gDiKO+XVMd8Mn0NWPWgc34ZQDTb2jKaUWQ7MuwoitXAsN2XVXNMpAw==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/fake-timers": "^29.7.0",
        "@jest/types": "^29.6.3",
        "@types/node": "*",
        "jest-mock": "^29.7.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/environment-jsdom-abstract": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment-jsdom-abstract/-/environment-jsdom-abstract-30.5.2.tgz",
      "integrity": "sha512-8/P+8hKv7L4mhFoB6gpYLj/fuzXk8PWrde7TDHh8tJz5pE1ktlMbg0y6hDY/V8MfAnispFlPl/vPifowLy3JGQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/environment": "30.5.2",
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "@types/jsdom": "*",
        "canvas": "^3.0.0",
        "jsdom": "*"
      },
      "peerDependenciesMeta": {
        "canvas": {
          "optional": true
        }
      }
    },
    "node_modules/@jest/environment-jsdom-abstract/node_modules/@jest/environment": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-30.5.2.tgz",
      "integrity": "sha512-nwFPOUMbmsjNNRCpnJpB9HbSZu4C07wDDds++5j+j1MezzPLxMPDdbdUVjr2o4RULDOValnDd70taPFI1EtxAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/environment-jsdom-abstract/node_modules/@jest/fake-timers": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-30.5.2.tgz",
      "integrity": "sha512-GKk0h0tKT5SpDPxDhPg3r9mm5s8/YCBzVNMOGdRiQXwUiMsjU10mVPlMaQstH6/cu50vOb8N9oQUMETHuwwxKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@sinonjs/fake-timers": "^15.4.0",
        "@types/node": "*",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/environment-jsdom-abstract/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/environment-jsdom-abstract/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/environment-jsdom-abstract/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/environment-jsdom-abstract/node_modules/@sinonjs/fake-timers": {
      "version": "15.5.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-15.5.0.tgz",
      "integrity": "sha512-i7HpIYIsUmdSTQbtBjs2b3VqMgDsVDWfzVPV3MuUrXVqJNZmzFB8YJeM9SPms2bGg5zg7HvKH31sPS1WoLLRFg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@sinonjs/commons": "^3.0.1"
      }
    },
    "node_modules/@jest/environment-jsdom-abstract/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@jest/environment-jsdom-abstract/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/environment/node_modules/jest-mock": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-mock/-/jest-mock-29.7.0.tgz",
      "integrity": "sha512-ITOMZn+UkYS4ZFh83xYAOzWStloNzJFO2s8DWrE4lhtGD+AorgnbkiKERe4wQVBydIGPx059g6riW5Btp6Llnw==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/types": "^29.6.3",
        "@types/node": "*",
        "jest-util": "^29.7.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/expect": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/expect/-/expect-30.5.2.tgz",
      "integrity": "sha512-2E+1Pg6jJxbRjLNLpciC71iri/3qsKJL222/aXJEFwC0VdUSvfS+JZQQLEVjUYYc8t8pQu2MGE3cF2+bNTYRsg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "expect": "30.5.2",
        "jest-snapshot": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/expect-utils": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/expect-utils/-/expect-utils-30.5.2.tgz",
      "integrity": "sha512-d/HOLSrJUlBIl6n3LzOa7cjW3xdePm5H5gQw2lixZ/0h157l9sw3mLblzFqnPcTbhDzhRQdBOX3A3KcG73nm5Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/fake-timers": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-29.7.0.tgz",
      "integrity": "sha512-q4DH1Ha4TTFPdxLsqDXK1d3+ioSL7yL5oCMJZgDYm6i+6CygW5E5xVr/D1HdsGxjt1ZWSfUAs9OxSB/BNelWrQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/types": "^29.6.3",
        "@sinonjs/fake-timers": "^10.0.2",
        "@types/node": "*",
        "jest-message-util": "^29.7.0",
        "jest-mock": "^29.7.0",
        "jest-util": "^29.7.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/fake-timers/node_modules/ansi-styles": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-5.2.0.tgz",
      "integrity": "sha512-Cxwpt2SfTzTtXcfOlzGEee8O+c+MmUgGrNiBcXnuWxuFJHe6a5Hz7qwhwe5OgaSYI0IJvkLqWX1ASG+cJOkEiA==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/@jest/fake-timers/node_modules/jest-message-util": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-message-util/-/jest-message-util-29.7.0.tgz",
      "integrity": "sha512-GBEV4GRADeP+qtB2+6u61stea8mGcOT4mCtrYISZwfu9/ISHFJ/5zOMXYbpBE9RsS5+Gb63DW4FgmnKJ79Kf6w==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/code-frame": "^7.12.13",
        "@jest/types": "^29.6.3",
        "@types/stack-utils": "^2.0.0",
        "chalk": "^4.0.0",
        "graceful-fs": "^4.2.9",
        "micromatch": "^4.0.4",
        "pretty-format": "^29.7.0",
        "slash": "^3.0.0",
        "stack-utils": "^2.0.3"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/fake-timers/node_modules/jest-mock": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-mock/-/jest-mock-29.7.0.tgz",
      "integrity": "sha512-ITOMZn+UkYS4ZFh83xYAOzWStloNzJFO2s8DWrE4lhtGD+AorgnbkiKERe4wQVBydIGPx059g6riW5Btp6Llnw==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/types": "^29.6.3",
        "@types/node": "*",
        "jest-util": "^29.7.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/fake-timers/node_modules/pretty-format": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/pretty-format/-/pretty-format-29.7.0.tgz",
      "integrity": "sha512-Pdlw/oPxN+aXdmM9R00JVC9WVFoCLTKJvDVLgmJ+qAffBMxsV85l/Lu7sNx4zSzPyoL2euImuEwHhOXdEgNFZQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/schemas": "^29.6.3",
        "ansi-styles": "^5.0.0",
        "react-is": "^18.0.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/fake-timers/node_modules/react-is": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-18.3.1.tgz",
      "integrity": "sha512-/LLMVyas0ljjAtoYiPqYiL8VWXzUUdThrmU5+n20DZv+a+ClRoevUzw5JxU+Ieh5/c87ytoTBV9G1FiKfNJdmg==",
      "dev": true,
      "license": "MIT",
      "peer": true
    },
    "node_modules/@jest/get-type": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/get-type/-/get-type-30.5.0.tgz",
      "integrity": "sha512-9/2VUPitAjmBzbvDvqrxmvB7BzWsBW0WmkkojX1ODuxX1NLGxx9gfaZpHB0z8DtJ9uhGNmZG/VXBhf8uO0OV8Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/globals": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/globals/-/globals-30.5.2.tgz",
      "integrity": "sha512-62zfS+dL+M5aTNHXCNLyqD+j4oqxTIzDYrZbpqMP8Yn+gvlAGyzC6BSPNb1ZmFOakV1RtFYX/O3FCQXSWmQdgg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/environment": "30.5.2",
        "@jest/expect": "30.5.2",
        "@jest/types": "30.5.1",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/globals/node_modules/@jest/environment": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-30.5.2.tgz",
      "integrity": "sha512-nwFPOUMbmsjNNRCpnJpB9HbSZu4C07wDDds++5j+j1MezzPLxMPDdbdUVjr2o4RULDOValnDd70taPFI1EtxAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/globals/node_modules/@jest/fake-timers": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-30.5.2.tgz",
      "integrity": "sha512-GKk0h0tKT5SpDPxDhPg3r9mm5s8/YCBzVNMOGdRiQXwUiMsjU10mVPlMaQstH6/cu50vOb8N9oQUMETHuwwxKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@sinonjs/fake-timers": "^15.4.0",
        "@types/node": "*",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/globals/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/globals/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/globals/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/globals/node_modules/@sinonjs/fake-timers": {
      "version": "15.5.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-15.5.0.tgz",
      "integrity": "sha512-i7HpIYIsUmdSTQbtBjs2b3VqMgDsVDWfzVPV3MuUrXVqJNZmzFB8YJeM9SPms2bGg5zg7HvKH31sPS1WoLLRFg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@sinonjs/commons": "^3.0.1"
      }
    },
    "node_modules/@jest/globals/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@jest/globals/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/pattern": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/pattern/-/pattern-30.5.0.tgz",
      "integrity": "sha512-HdNQYSdRTEBNrginaqzQtTjG0HRMfrra/z6Ok7uL3S87vSlarIVohEsJsSj5edu3MiHoHjAkvPROz5ZjoKai+w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "jest-regex-util": "30.5.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/pattern/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/react-is-18": {
      "name": "react-is",
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-18.3.1.tgz",
      "integrity": "sha512-/LLMVyas0ljjAtoYiPqYiL8VWXzUUdThrmU5+n20DZv+a+ClRoevUzw5JxU+Ieh5/c87ytoTBV9G1FiKfNJdmg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/react-is-19": {
      "name": "react-is",
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-19.3.1.tgz",
      "integrity": "sha512-RRieF6IyxQBkcK6pP8xOHprLTPW6QjRkbGdImtqNme+/hYVwCZkLQLdlZGOhUqXwkS9IEynaGvPJtv6XB/cz0Q==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/reporters": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/reporters/-/reporters-30.5.2.tgz",
      "integrity": "sha512-ev6E9iG73twQcfAfoTnviuYkr3yOrYbzAtMFCimv2fxHXPIp9PBt2u1wNMt0aYWgl8FPwIcS8oqRJg6alnht4Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@bcoe/v8-coverage": "^0.2.3",
        "@jest/console": "30.5.2",
        "@jest/test-result": "30.5.2",
        "@jest/transform": "30.5.2",
        "@jest/types": "30.5.1",
        "@jridgewell/trace-mapping": "^0.3.31",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "collect-v8-coverage": "^1.0.2",
        "exit-x": "^0.2.2",
        "glob": "^13.0.6",
        "graceful-fs": "^4.2.11",
        "istanbul-lib-coverage": "^3.0.0",
        "istanbul-lib-instrument": "^6.0.0",
        "istanbul-lib-report": "^3.0.0",
        "istanbul-lib-source-maps": "^5.0.0",
        "istanbul-reports": "^3.1.3",
        "jest-message-util": "30.5.1",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "slash": "^3.0.0",
        "string-length": "^4.0.2",
        "v8-to-istanbul": "^9.0.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "node-notifier": "^8.0.1 || ^9.0.0 || ^10.0.0"
      },
      "peerDependenciesMeta": {
        "node-notifier": {
          "optional": true
        }
      }
    },
    "node_modules/@jest/reporters/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/reporters/node_modules/@jest/transform": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/transform/-/transform-30.5.2.tgz",
      "integrity": "sha512-LBGwmaE886C41jDZ65eqR1YbXM7642MK3ZhTowZd5+xDlrDLuf4ePuDdDmVSvcr8NTVJ3MqxLkMbUCzuigUaoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@jest/types": "30.5.1",
        "@jridgewell/trace-mapping": "^0.3.31",
        "babel-plugin-istanbul": "^8.0.0",
        "chalk": "^4.1.2",
        "convert-source-map": "^2.0.0",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "pirates": "^4.0.7",
        "slash": "^3.0.0",
        "write-file-atomic": "^5.0.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/reporters/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/reporters/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/reporters/node_modules/babel-plugin-istanbul": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-istanbul/-/babel-plugin-istanbul-8.0.0.tgz",
      "integrity": "sha512-18wCskrN3DgbuBmp1gr7LBGT8xdz5xhQQqFvFhVxbkl8VBCrMKQ2YtqBWtUal1Zrc1HTuX0011+Brjw78TCFkg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "workspaces": [
        "test/babel-8"
      ],
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.0.0",
        "@istanbuljs/load-nyc-config": "^1.0.0",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-instrument": "^6.0.2",
        "test-exclude": "^7.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@jest/reporters/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/reporters/node_modules/brace-expansion": {
      "version": "2.1.8",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-2.1.8.tgz",
      "integrity": "sha512-BnlDzDYQoplTsZSvPi86CNzmbcb07X8ufR8fk1zivaiEJlXJkiq1MQyDCVmlWcsWbj6aWXqHnrwwevbrm/Saig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0"
      }
    },
    "node_modules/@jest/reporters/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@jest/reporters/node_modules/glob": {
      "version": "13.0.7",
      "resolved": "https://registry.npmjs.org/glob/-/glob-13.0.7.tgz",
      "integrity": "sha512-wfsFgXQ8A3SEI9XGf7Nl3Y9l7ffSrGh7SUCT7vU/2CzYPep9kjxAn1S40F9OPKxAMGCVl7HtNlJhrCJUeUq83g==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "minimatch": "^10.2.2",
        "minipass": "^7.1.3",
        "path-scurry": "^2.0.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/reporters/node_modules/istanbul-lib-instrument": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/istanbul-lib-instrument/-/istanbul-lib-instrument-6.0.3.tgz",
      "integrity": "sha512-Vtgk7L/R2JHyyGW07spoFlB8/lpjiOLTjMdms6AFMraYt3BaJauod/NGrfnVG/y4Ix1JEuMRPDPEj2ua+zz1/Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@babel/core": "^7.23.9",
        "@babel/parser": "^7.23.9",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-coverage": "^3.2.0",
        "semver": "^7.5.4"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@jest/reporters/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/reporters/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/reporters/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/reporters/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/reporters/node_modules/lru-cache": {
      "version": "11.6.0",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-11.6.0.tgz",
      "integrity": "sha512-YkzBl7mf6lJnQyG73hQg/cP4ScPVne3glI5MWlBRdHawpugolNHSQE6hQQ98JhSLldiMpC0JC38DUgZsKqXrDQ==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/@jest/reporters/node_modules/path-scurry": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/path-scurry/-/path-scurry-2.0.2.tgz",
      "integrity": "sha512-3O/iVVsJAPsOnpwWIeD+d6z/7PmqApyQePUtCndjatj/9I5LylHvt5qluFaBT3I5h3r1ejfR056c+FCv+NnNXg==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^11.0.0",
        "minipass": "^7.1.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/reporters/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@jest/reporters/node_modules/signal-exit": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-4.1.0.tgz",
      "integrity": "sha512-bzyZ1e88w9O1iNJbKnOlvYTrWPDl46O1bG0D3XInv+9tkPrxrN8jUUTiFlDkkmKWgn1M6CfIA13SuGqOa9Korw==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/reporters/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/@jest/reporters/node_modules/test-exclude": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/test-exclude/-/test-exclude-7.0.2.tgz",
      "integrity": "sha512-u9E6A+ZDYdp7a4WnarkXPZOx8Ilz46+kby6p1yZ8zsGTz9gYa6FIS7lj2oezzNKmtdyyJNNmmXDppga5GB7kSw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "@istanbuljs/schema": "^0.1.2",
        "glob": "^10.4.1",
        "minimatch": "^10.2.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@jest/reporters/node_modules/test-exclude/node_modules/glob": {
      "version": "10.5.0",
      "resolved": "https://registry.npmjs.org/glob/-/glob-10.5.0.tgz",
      "integrity": "sha512-DfXN8DfhJ7NH3Oe7cFmu3NCu1wKbkReJ8TorzSAFbSKrlNaQSKfIzqYqVY8zlbs2NLBbWpRiU52GX2PbaBVNkg==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "foreground-child": "^3.1.0",
        "jackspeak": "^3.1.2",
        "minimatch": "^9.0.4",
        "minipass": "^7.1.2",
        "package-json-from-dist": "^1.0.0",
        "path-scurry": "^1.11.1"
      },
      "bin": {
        "glob": "dist/esm/bin.mjs"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/reporters/node_modules/test-exclude/node_modules/glob/node_modules/minimatch": {
      "version": "9.0.9",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-9.0.9.tgz",
      "integrity": "sha512-OBwBN9AL4dqmETlpS2zasx+vTeWclWzkblfZk7KTA5j3jeOONz/tRCnZomUyvNg83wL5Zv9Ss6HMJXAgL8R2Yg==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^2.0.2"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/reporters/node_modules/test-exclude/node_modules/lru-cache": {
      "version": "10.4.3",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-10.4.3.tgz",
      "integrity": "sha512-JNAzZcXrCt42VGLuYz0zfAzDfAvJWW6AfYlDBQyDV5DClI2m5sAmK+OIO7s59XfsRsWHp02jAJrRadPRGTt6SQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/@jest/reporters/node_modules/test-exclude/node_modules/path-scurry": {
      "version": "1.11.1",
      "resolved": "https://registry.npmjs.org/path-scurry/-/path-scurry-1.11.1.tgz",
      "integrity": "sha512-Xa4Nw17FS9ApQFJ9umLiJS4orGjm7ZzwUrwamcGQuHSzDyth9boKDaycYdDcZDuqYATXw4HFXgaqWTctW/v1HA==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^10.2.0",
        "minipass": "^5.0.0 || ^6.0.2 || ^7.0.0"
      },
      "engines": {
        "node": ">=16 || 14 >=14.18"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/@jest/reporters/node_modules/write-file-atomic": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/write-file-atomic/-/write-file-atomic-5.0.1.tgz",
      "integrity": "sha512-+QU2zd6OTD8XWIJCbffaiQeH9U73qIqafo1x6V1snCWYGJf6cVE0cDR4D8xRzcEnfI21IFrUPzPGtcPf8AC+Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "imurmurhash": "^0.1.4",
        "signal-exit": "^4.0.1"
      },
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/schemas": {
      "version": "29.6.3",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-29.6.3.tgz",
      "integrity": "sha512-mo5j5X+jIZmJQveBKeS/clAueipV7KgiX1vMgCxam1RNYiqE1w62n0/tJJnHtjW8ZHcQco5gY85jA3mi0L+nSA==",
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.27.8"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/snapshot-utils": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/snapshot-utils/-/snapshot-utils-30.5.1.tgz",
      "integrity": "sha512-V3wnxNtiVmw5PPVg433Cn3VdXnsOeu/ofLw3KC04Bn2y1wIlU5kozXQn48rhrgj/02LrCVtntTEF1yBha0XSUw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "chalk": "^4.1.2",
        "graceful-fs": "^4.2.11",
        "natural-compare": "^1.4.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/snapshot-utils/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/snapshot-utils/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/snapshot-utils/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/source-map": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/source-map/-/source-map-30.5.2.tgz",
      "integrity": "sha512-c5CehvkbfHX6yyNg7bMn2ylqlp9AHXuZ/3hPH/Lh5bxD/vefd/lV9HBjMqXef9yQNqkdwyZvkLSVSwB38hy8Qw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/trace-mapping": "^0.3.31",
        "callsites": "^3.1.0",
        "convert-source-map": "^2.0.0",
        "graceful-fs": "^4.2.11"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-result": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/test-result/-/test-result-30.5.2.tgz",
      "integrity": "sha512-eO6YU5rsLfs60ne694e0IAmRgeBnoA8mu0nlxXDbl/1j5km0o2vO9/VbbUIKIH+WRKKEI+ELgwraRGn2Lhep8g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/console": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "collect-v8-coverage": "^1.0.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-result/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-result/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-result/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/test-sequencer": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/test-sequencer/-/test-sequencer-30.5.2.tgz",
      "integrity": "sha512-bmij8jZyYAC47ExT2GeP7PcrlwSNS+Bp3KeRuBH88gpcxqDv6fljN8PemS4J/lLZ79xb6mpaennQTTq0zUAVVg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/test-result": "30.5.2",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "slash": "^3.0.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-sequencer/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-sequencer/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-sequencer/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jest/test-sequencer/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@jest/test-sequencer/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-sequencer/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-sequencer/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-sequencer/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/@jest/test-sequencer/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/@jest/transform": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/@jest/transform/-/transform-29.7.0.tgz",
      "integrity": "sha512-ok/BTPFzFKVMwO5eOHRrvnBVHdRy9IrsrW1GpMaQ9MCnilNLXQKmAX8s1YXDFaai9xJpac2ySzV0YeRRECr2Vw==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/core": "^7.11.6",
        "@jest/types": "^29.6.3",
        "@jridgewell/trace-mapping": "^0.3.18",
        "babel-plugin-istanbul": "^6.1.1",
        "chalk": "^4.0.0",
        "convert-source-map": "^2.0.0",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.9",
        "jest-haste-map": "^29.7.0",
        "jest-regex-util": "^29.6.3",
        "jest-util": "^29.7.0",
        "micromatch": "^4.0.4",
        "pirates": "^4.0.4",
        "slash": "^3.0.0",
        "write-file-atomic": "^4.0.2"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jest/types": {
      "version": "29.6.3",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-29.6.3.tgz",
      "integrity": "sha512-u3UPsIilWKOM3F9CXtrG8LEJmNxwoCQC/XVj4IKYXvvpx7QIi/Kg1LI5uDmDpKlac62NUtX7eLjRh+jVZcLOzw==",
      "license": "MIT",
      "dependencies": {
        "@jest/schemas": "^29.6.3",
        "@types/istanbul-lib-coverage": "^2.0.0",
        "@types/istanbul-reports": "^3.0.0",
        "@types/node": "*",
        "@types/yargs": "^17.0.8",
        "chalk": "^4.0.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/@jridgewell/gen-mapping": {
      "version": "0.3.13",
      "resolved": "https://registry.npmjs.org/@jridgewell/gen-mapping/-/gen-mapping-0.3.13.tgz",
      "integrity": "sha512-2kkt/7niJ6MgEPxF0bYdQ6etZaA+fQvDcLKckhy1yIQOzaoKjBBjSj63/aLVjYE3qhRt5dvM+uUyfCg6UKCBbA==",
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/remapping": {
      "version": "2.3.5",
      "resolved": "https://registry.npmjs.org/@jridgewell/remapping/-/remapping-2.3.5.tgz",
      "integrity": "sha512-LI9u/+laYG4Ds1TDKSJW2YPrIlcVYOwi2fUC6xB43lueCjgxV4lffOCZCtYFiH6TNOX+tQKXx97T4IKHbhyHEQ==",
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.5",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/resolve-uri": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/@jridgewell/resolve-uri/-/resolve-uri-3.1.3.tgz",
      "integrity": "sha512-lhTtjtoEArWBjismtfS761S9Hlyn+nIZqOZVYoZ1Xn82PMNMVnk+jj/NhC4fAXGTs7ydONcJiR5vyQBTMDu27g==",
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@jridgewell/source-map": {
      "version": "0.3.11",
      "resolved": "https://registry.npmjs.org/@jridgewell/source-map/-/source-map-0.3.11.tgz",
      "integrity": "sha512-ZMp1V8ZFcPG5dIWnQLr3NSI1MiCU7UETdS/A0G8V/XWHvJv3ZsFqutJn1Y5RPmAPX6F3BiE397OqveU/9NCuIA==",
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.5",
        "@jridgewell/trace-mapping": "^0.3.25"
      }
    },
    "node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "license": "MIT"
    },
    "node_modules/@jridgewell/trace-mapping": {
      "version": "0.3.31",
      "resolved": "https://registry.npmjs.org/@jridgewell/trace-mapping/-/trace-mapping-0.3.31.tgz",
      "integrity": "sha512-zzNR+SdQSDJzc8joaeP8QQoCQr8NuYx2dIIytl1QeBEZHJ9uW6hebsrYgbz8hJwUQao3TWCMtmfV8Nu1twOLAw==",
      "license": "MIT",
      "dependencies": {
        "@jridgewell/resolve-uri": "^3.1.0",
        "@jridgewell/sourcemap-codec": "^1.4.14"
      }
    },
    "node_modules/@noxcturnal/noxcturnal-darwin-arm64": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@noxcturnal/noxcturnal-darwin-arm64/-/noxcturnal-darwin-arm64-0.2.3.tgz",
      "integrity": "sha512-dgsKMmPAQ4NNmQm008jPRRQ5TB4s6s4CpQSJi9G2s+0DutGZLkpTqsmJIKZXWFzFnxZidkVkHwtKlMF3awXU0w==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@noxcturnal/noxcturnal-darwin-x64": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@noxcturnal/noxcturnal-darwin-x64/-/noxcturnal-darwin-x64-0.2.3.tgz",
      "integrity": "sha512-3jpg3krHTF55RPcXUb91G9Zq0kzj9P8NNqUJLdy3jR/QyN9+524qp6gfWhpORVtFS2ynseh7is06x9r7SkS83g==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@noxcturnal/noxcturnal-linux-arm64-gnu": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@noxcturnal/noxcturnal-linux-arm64-gnu/-/noxcturnal-linux-arm64-gnu-0.2.3.tgz",
      "integrity": "sha512-t/wbSRpYBxehxoHa43PlMb91/7G9oKvp7f3r6EB0x52/Sz0um80Cvgea1H59vicxxchKGm9NhgXpHJs7ta6qmg==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@noxcturnal/noxcturnal-linux-arm64-musl": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@noxcturnal/noxcturnal-linux-arm64-musl/-/noxcturnal-linux-arm64-musl-0.2.3.tgz",
      "integrity": "sha512-T8Y/dmgMEefaMUL7dTD9WmSSrF54Z+JOZtUzsfvTeffFiW5SCt6LJ6mUWxvls7tpkPRSAAuNzuWz0J994mE2jA==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@noxcturnal/noxcturnal-linux-x64-gnu": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@noxcturnal/noxcturnal-linux-x64-gnu/-/noxcturnal-linux-x64-gnu-0.2.3.tgz",
      "integrity": "sha512-qbMK8x/KjImy1X7/EhWGx6zjFhN8w1GyJ1Tv1yQMveHFd44abxqJAh4lYJ36NF6RMuwIAkCd2REvsD3FN0bZvQ==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@noxcturnal/noxcturnal-linux-x64-musl": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@noxcturnal/noxcturnal-linux-x64-musl/-/noxcturnal-linux-x64-musl-0.2.3.tgz",
      "integrity": "sha512-TA6ZL8+OPHg0kHltsiQKpORXJWUuVHCuCDcNcl5A5nWq9Q54ij0N1qknjjCKlZODx3Zxnw4liCgdYnjQKoyoOg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@noxcturnal/noxcturnal-win32-arm64-msvc": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@noxcturnal/noxcturnal-win32-arm64-msvc/-/noxcturnal-win32-arm64-msvc-0.2.3.tgz",
      "integrity": "sha512-A6ZRX56bsU9r/gDYeMujnAKWzmVZqWBIpMYqdR5OR06lKiqInMpMBaRuGkRIBC+d6gzsCX+dlv+YFtuiaJ5L0A==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@noxcturnal/noxcturnal-win32-x64-msvc": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/@noxcturnal/noxcturnal-win32-x64-msvc/-/noxcturnal-win32-x64-msvc-0.2.3.tgz",
      "integrity": "sha512-oMLgl22BGdW6TUsR8Y/thnz9AEVxUDkVl8cTgo42hqzq5HdRd489Vi/vP9gaqPxGf8D79Hds7JPTMLPFkmVhoA==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@oxc-project/types": {
      "version": "0.154.0",
      "resolved": "https://registry.npmjs.org/@oxc-project/types/-/types-0.154.0.tgz",
      "integrity": "sha512-KYOUGQFlLWR+s4QMV2Q9ko38TZm7EdO87Qm7rvZLqk/webse/cDjtyxKhg/47l0byCbs/k46LT8qc4PKjAikzA==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/oxc-project"
      }
    },
    "node_modules/@parcel/watcher": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher/-/watcher-2.6.0.tgz",
      "integrity": "sha512-7FNeNl8NCE7aINx7WXiKQrPYZWC/hvrTsmk6zmxbI7LTXE7hVek/n8AfVgpe2y82zl3w0HvCHN0bVKMBoJcC0w==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "dependencies": {
        "detect-libc": "^2.0.3",
        "is-glob": "^4.0.3",
        "node-addon-api": "^7.0.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      },
      "optionalDependencies": {
        "@parcel/watcher-android-arm64": "2.6.0",
        "@parcel/watcher-darwin-arm64": "2.6.0",
        "@parcel/watcher-darwin-x64": "2.6.0",
        "@parcel/watcher-freebsd-x64": "2.6.0",
        "@parcel/watcher-linux-arm-glibc": "2.6.0",
        "@parcel/watcher-linux-arm-musl": "2.6.0",
        "@parcel/watcher-linux-arm64-glibc": "2.6.0",
        "@parcel/watcher-linux-arm64-musl": "2.6.0",
        "@parcel/watcher-linux-x64-glibc": "2.6.0",
        "@parcel/watcher-linux-x64-musl": "2.6.0",
        "@parcel/watcher-win32-arm64": "2.6.0",
        "@parcel/watcher-win32-x64": "2.6.0"
      }
    },
    "node_modules/@parcel/watcher-android-arm64": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-android-arm64/-/watcher-android-arm64-2.6.0.tgz",
      "integrity": "sha512-trgpLSCKRC/huFjXX/Smh+0sWe4+YtKfktIToiMl59ghz7z+qkH6kMvNnUbLyRs9N11t8l4svSCs1+5B3rOAhA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-darwin-arm64": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-darwin-arm64/-/watcher-darwin-arm64-2.6.0.tgz",
      "integrity": "sha512-Y3QV0gl7Q1zbfueunkWIERICbEojQFCgpyG7YqOGNFLsckXyI1xu9mAIUpKY9QBYzBtSkN8dBPwd3yiAO9ovMw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-darwin-x64": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-darwin-x64/-/watcher-darwin-x64-2.6.0.tgz",
      "integrity": "sha512-Ohv6OpzhUfKYD7Beb8kDvG0jbIxORCYY1JRdZnaBtnjjkJxgD7ZVL0nw2sCYd0yTMKTvz3nnTnOF3cDifK+kvw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-freebsd-x64": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-freebsd-x64/-/watcher-freebsd-x64-2.6.0.tgz",
      "integrity": "sha512-5HmXvDgs8VK+74jF9y9/2FE3/OnlcKmc56tjmSrEuZjpSZOGL+fvAu+HKJBdPs9uwoP2hE6TlSUpXZ/C5jUFmQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-linux-arm-glibc": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-linux-arm-glibc/-/watcher-linux-arm-glibc-2.6.0.tgz",
      "integrity": "sha512-Ps/hui3A+vMbjdqlqAowK2ZL8+BO8dBjxeWXj6npTBs3jx4wWmbPpaLuqwrQrSqIVMCnpWo238bJ1U37GhQOYg==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-linux-arm-musl": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-linux-arm-musl/-/watcher-linux-arm-musl-2.6.0.tgz",
      "integrity": "sha512-9c6AUHgHoG+IY88MRIHupztQiQnrbqHYQjkM2btA+Bf/wQnQMuiD0Wfk1EVv3TlNT3x41uU71rn6E4xh/+zvkw==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-linux-arm64-glibc": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-linux-arm64-glibc/-/watcher-linux-arm64-glibc-2.6.0.tgz",
      "integrity": "sha512-yHRqS2owEXe6Hic9z6Mh1ECsCd+ODVOGvZDyciqRd21+v+o+DnXMOrw50DSpIG2sb8GPEaPPmfeCAWKPJdq46g==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-linux-arm64-musl": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-linux-arm64-musl/-/watcher-linux-arm64-musl-2.6.0.tgz",
      "integrity": "sha512-WhB2e/V7rqdHHWZusBSPuy5Ei8S6lSz6FE5TKKQz5h3a0O+C+mhY7vxU9b/stqvMb8beLnPY82ZrFTLKs+SrKA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-linux-x64-glibc": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-linux-x64-glibc/-/watcher-linux-x64-glibc-2.6.0.tgz",
      "integrity": "sha512-ulGE6x6Oz6iAwg75T8YQSoguBWasniIbX+QWpaYPcCnDOpdWX3k+4xbEYPZVLxOuoJI+svJJPD3sEj8G7lrQ3A==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-linux-x64-musl": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-linux-x64-musl/-/watcher-linux-x64-musl-2.6.0.tgz",
      "integrity": "sha512-tkBYKt7YQrjIJWYDnto2YgO8MRkjlMTSNoRHzsXinBqbLdeOM3L32wPZJvIZxqaLMfSlS/4sUjH/6STVP/XDLw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-win32-arm64": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-win32-arm64/-/watcher-win32-arm64-2.6.0.tgz",
      "integrity": "sha512-gIZAP23jaHjGWasY/TY6yL7NHFClf0Ga7FN+iINvk+KN94rhm94lYZhFsbYFNcA04/onvGD9kKmiJLJB2HbNwQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@parcel/watcher-win32-x64": {
      "version": "2.6.0",
      "resolved": "https://registry.npmjs.org/@parcel/watcher-win32-x64/-/watcher-win32-x64-2.6.0.tgz",
      "integrity": "sha512-cA+/pXV2YkfxlIcXOQ5fSWqAzzPyD78/x5qbK/I0vUkrlYHA8TIz+MXjAbGouguKVSI4bOmkTSJ1/poVSsgt+A==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/@pkgjs/parseargs": {
      "version": "0.11.0",
      "resolved": "https://registry.npmjs.org/@pkgjs/parseargs/-/parseargs-0.11.0.tgz",
      "integrity": "sha512-+1VkjdD0QBLPodGrJUeqarH8VAIvQODIbwh9XpP5Syisf7YoQgsJKPNFoqqLQlu+VQ/tVSshMR6loPMn8U+dPg==",
      "dev": true,
      "license": "MIT",
      "optional": true,
      "engines": {
        "node": ">=14"
      }
    },
    "node_modules/@pkgr/core": {
      "version": "0.3.6",
      "resolved": "https://registry.npmjs.org/@pkgr/core/-/core-0.3.6.tgz",
      "integrity": "sha512-SEeaJLb3qBNF/OaXnaR1NmmBbFYk1zC0ZH/52fATcRPLFg/p791YrcyFFy44Bo9sLaGuSuLp5Q6axbb/O+v/RA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^14.18.0 || >=16.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/pkgr"
      }
    },
    "node_modules/@react-native/asset-utils": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/asset-utils/-/asset-utils-0.88.2.tgz",
      "integrity": "sha512-pgCxATgFs5rR7f61ZluwEIW4WDc3qH9HlFqY9NxBO02SgoO9pfhMG/RmDu3TlVLprsfXGLb5hStbd2VEnnARCg==",
      "license": "MIT",
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/babel-plugin-codegen": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/babel-plugin-codegen/-/babel-plugin-codegen-0.88.2.tgz",
      "integrity": "sha512-YtJCKfzFnGKOAGRrJhNTvs/eRlD+Fs8TIB74mWl9ZWWdM6rrfebaYb/PtNvqK8ZpwvBpJk9UROw3HCNup9UFYg==",
      "license": "MIT",
      "dependencies": {
        "@babel/traverse": "^7.29.0",
        "@react-native/codegen": "0.88.2"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/babel-preset": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/babel-preset/-/babel-preset-0.88.2.tgz",
      "integrity": "sha512-8U8aNrgK4xSZK+Ci4pJx9DYdfRUId0qTBchLUrsO5btKzkKQsisR2twDgxmP6j/DL5QtT21HlY4QtR6aQG8fSg==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/plugin-proposal-export-default-from": "^7.24.7",
        "@babel/plugin-syntax-dynamic-import": "^7.8.3",
        "@babel/plugin-syntax-export-default-from": "^7.24.7",
        "@babel/plugin-syntax-nullish-coalescing-operator": "^7.8.3",
        "@babel/plugin-syntax-optional-chaining": "^7.8.3",
        "@babel/plugin-transform-async-generator-functions": "^7.25.4",
        "@babel/plugin-transform-async-to-generator": "^7.24.7",
        "@babel/plugin-transform-block-scoping": "^7.25.0",
        "@babel/plugin-transform-class-properties": "^7.25.4",
        "@babel/plugin-transform-classes": "^7.25.4",
        "@babel/plugin-transform-destructuring": "^7.24.8",
        "@babel/plugin-transform-flow-strip-types": "^7.25.2",
        "@babel/plugin-transform-for-of": "^7.24.7",
        "@babel/plugin-transform-modules-commonjs": "^7.24.8",
        "@babel/plugin-transform-named-capturing-groups-regex": "^7.24.7",
        "@babel/plugin-transform-nullish-coalescing-operator": "^7.24.7",
        "@babel/plugin-transform-optional-catch-binding": "^7.24.7",
        "@babel/plugin-transform-optional-chaining": "^7.24.8",
        "@babel/plugin-transform-private-methods": "^7.24.7",
        "@babel/plugin-transform-private-property-in-object": "^7.24.7",
        "@babel/plugin-transform-react-display-name": "^7.24.7",
        "@babel/plugin-transform-react-jsx": "^7.25.2",
        "@babel/plugin-transform-react-jsx-self": "^7.24.7",
        "@babel/plugin-transform-react-jsx-source": "^7.24.7",
        "@babel/plugin-transform-regenerator": "^7.24.7",
        "@babel/plugin-transform-runtime": "^7.24.7",
        "@babel/plugin-transform-typescript": "^7.25.2",
        "@babel/plugin-transform-unicode-regex": "^7.24.7",
        "@react-native/babel-plugin-codegen": "0.88.2",
        "babel-plugin-transform-flow-enums": "^0.0.2",
        "flow-parser": "0.327.0",
        "react-refresh": "^0.14.0"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      },
      "peerDependencies": {
        "@babel/core": "*"
      }
    },
    "node_modules/@react-native/codegen": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/codegen/-/codegen-0.88.2.tgz",
      "integrity": "sha512-ghUtN8yszpUdMQD05veBTPC1uk0mdACAL16XPcKO4HbDgaZPxMD02jPobxDGaoQEbA2o1SjTqABh7Z0qs1zQCg==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/parser": "^7.29.0",
        "flow-parser": "0.327.0",
        "invariant": "^2.2.4",
        "nullthrows": "^1.1.1",
        "tinyglobby": "^0.2.15",
        "yargs": "^17.6.2"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      },
      "peerDependencies": {
        "@babel/core": "*"
      }
    },
    "node_modules/@react-native/community-cli-plugin": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/community-cli-plugin/-/community-cli-plugin-0.88.2.tgz",
      "integrity": "sha512-WCkkq8T52F6wSGiQuWoGOdCahY6oCuvGPARnA/ESvyDF0KL2EVAeWPm4tCesBpS/5rj8FSidCPhaLygfAN9rEw==",
      "license": "MIT",
      "dependencies": {
        "@react-native/asset-utils": "0.88.2",
        "@react-native/dev-middleware": "0.88.2",
        "commander": "^12.0.0",
        "debug": "^4.4.0",
        "invariant": "^2.2.4",
        "metro": "^0.87.1",
        "semver": "^7.1.3"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      },
      "peerDependencies": {
        "@react-native-community/cli": "*",
        "@react-native/metro-config": "0.88.2"
      },
      "peerDependenciesMeta": {
        "@react-native-community/cli": {
          "optional": true
        },
        "@react-native/metro-config": {
          "optional": true
        }
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/commander": {
      "version": "12.1.0",
      "resolved": "https://registry.npmjs.org/commander/-/commander-12.1.0.tgz",
      "integrity": "sha512-Vw8qHK3bZM9y/P10u3Vib8o/DdkvA2OtPtZvD871QKjy74Wj1WSKFILMPRPSdUSx5RFK1arlJzEtA4PkFgnbuA==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/flow-estree": {
      "version": "0.336.0",
      "resolved": "https://registry.npmjs.org/flow-estree/-/flow-estree-0.336.0.tgz",
      "integrity": "sha512-0VaGWHJourzh88otU5bVJ4Z/oIsD+R6yaeR0Q8t8dezsKQI/RLi5m3fNzkiLYLhJ+YwM3JRSKlOqGplOI5Yo3w==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/flow-parser": {
      "version": "0.336.0",
      "resolved": "https://registry.npmjs.org/flow-parser/-/flow-parser-0.336.0.tgz",
      "integrity": "sha512-O8QvQf/B3rBF+eagcc9/WMAjfJoaKckdgSd8PT/qvMIIe4ZjVKrSqV5SDnRFAKY0VrE8r5C4ADYgvYhmwkWADA==",
      "license": "MIT",
      "dependencies": {
        "flow-estree": "0.336.0"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro/-/metro-0.87.4.tgz",
      "integrity": "sha512-2QbZUbAIYi6dpiE3GRGVIYasSyFYEv9/3sP5VJgZPJ45XyMem/uJc3aSjMUzlniLiRhlh1Cg5WvojZIW+UGSPg==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.0",
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/parser": "^7.29.9",
        "@babel/template": "^7.28.6",
        "@babel/traverse": "^7.29.10",
        "@babel/types": "^7.29.8",
        "accepts": "^2.0.0",
        "connect": "^3.6.5",
        "debug": "^4.4.0",
        "error-stack-parser": "^2.0.6",
        "flow-enums-runtime": "^0.0.6",
        "flow-parser": "0.336.0",
        "invariant": "^2.2.4",
        "jest-worker": "^29.7.0",
        "jsc-safe-url": "^0.2.2",
        "lodash.throttle": "^4.1.1",
        "metro-babel-transformer": "0.87.4",
        "metro-cache": "0.87.4",
        "metro-cache-key": "0.87.4",
        "metro-config": "0.87.4",
        "metro-core": "0.87.4",
        "metro-file-map": "0.87.4",
        "metro-resolver": "0.87.4",
        "metro-runtime": "0.87.4",
        "metro-source-map": "0.87.4",
        "metro-symbolicate": "0.87.4",
        "metro-transform-plugins": "0.87.4",
        "metro-transform-worker": "0.87.4",
        "mime-types": "^3.0.1",
        "nullthrows": "^1.1.1",
        "serialize-error": "^2.1.0",
        "source-map": "^0.5.6",
        "throat": "^5.0.0",
        "ws": "^7.5.10",
        "yargs": "^17.6.2"
      },
      "bin": {
        "metro": "src/cli.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-babel-transformer": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-babel-transformer/-/metro-babel-transformer-0.87.4.tgz",
      "integrity": "sha512-wnQfywqATGmvHhi5oOntoGWZKbp5Xd7VPhoQ2In5cD5hKw+JbB1CjxTF7TFSJ03MjsSnKbNLS+Zo18OkUIK6NA==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "flow-enums-runtime": "^0.0.6",
        "flow-parser": "0.336.0",
        "metro-cache-key": "0.87.4",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-cache": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-cache/-/metro-cache-0.87.4.tgz",
      "integrity": "sha512-Oqh8FrwZZYdxps7VXCIciGYfdydwx4Jd3OCQQXSYK5sd1eSZ4YX7UMvlAoLac1S6lIf2XDh9wIEAZd98mJuuCw==",
      "license": "MIT",
      "dependencies": {
        "exponential-backoff": "^3.1.1",
        "flow-enums-runtime": "^0.0.6",
        "https-proxy-agent": "^7.0.5",
        "metro-core": "0.87.4"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-cache-key": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-cache-key/-/metro-cache-key-0.87.4.tgz",
      "integrity": "sha512-laI93z6XRdGYZEYTwNasfp7rH1h7XS6pUPdI10Sew6HDTebZu6xHE0kDzUDL+Ha4WXFCg0ianaydn02emoq25Q==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-config": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-config/-/metro-config-0.87.4.tgz",
      "integrity": "sha512-U8TxrQGkV1/Ao1nJ7yI7fm2DGXYtfb+RJDZMtBuyhysjA/MoiuJAg8gYCPe+2yNidDE+miiSKsH/BHPsl1ZnJw==",
      "license": "MIT",
      "dependencies": {
        "connect": "^3.6.5",
        "flow-enums-runtime": "^0.0.6",
        "jest-validate": "^29.7.0",
        "metro": "0.87.4",
        "metro-cache": "0.87.4",
        "metro-core": "0.87.4",
        "metro-runtime": "0.87.4"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-core": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-core/-/metro-core-0.87.4.tgz",
      "integrity": "sha512-4zA7UfWn3IqJaGPvV2CHbjUBMWELCjcJR6/WBL9D3xKhGrcO5XboXFgoi+VfqEHe0GJyZqtooq1dydbxfNDiCg==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "lodash.throttle": "^4.1.1",
        "metro-resolver": "0.87.4"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-file-map": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-file-map/-/metro-file-map-0.87.4.tgz",
      "integrity": "sha512-DFgTgrCO5ax9WSrAJ6b03rtxsWiEBFQGEo9GbVl7WU1IYDcKufEt+4GjSjHPn9rkV0V47QDYSpPZEKCrSPPs/w==",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.4.0",
        "fb-watchman": "^2.0.0",
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "jest-worker": "^29.7.0",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-minify-terser": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-minify-terser/-/metro-minify-terser-0.87.4.tgz",
      "integrity": "sha512-IUCzQ76js1ZKUPFoF8OBis9ilvlDY7AbJpUYSzeQpKJFqCbENYYm0WtCZFruYbhPrHymSalzL/iWv1S51pJNag==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "terser": "^5.15.0"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-resolver": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-resolver/-/metro-resolver-0.87.4.tgz",
      "integrity": "sha512-SyIk/ny/qb2k90m1q6XscRdA/yD+jI3sBT9c1L+303+hnsS5wVTOlnhOq49VITx212QIoQlSr/QvCsmwsRjpVg==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-runtime": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-runtime/-/metro-runtime-0.87.4.tgz",
      "integrity": "sha512-GO8dVbAPPRdw7/gZ8zFm0Ooc9O1sDWDe5zWh4oknuigodQvC3E7+VT0Kzd4guAocBpOa3sSy9ebTqmNfhSYixg==",
      "license": "MIT",
      "dependencies": {
        "@babel/runtime": "^7.25.0",
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-source-map": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-source-map/-/metro-source-map-0.87.4.tgz",
      "integrity": "sha512-1R9qlUS4GPqYhrAA0s15LQj6PhDVuCniGHm97IGef3+eFQdcgQ/VBf+oTN7ll7NUgi1YZbAyv/baP4dEGF0JVw==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/traverse": "^7.29.10",
        "@babel/types": "^7.29.8",
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "metro-symbolicate": "0.87.4",
        "nullthrows": "^1.1.1",
        "ob1": "0.87.4",
        "source-map": "^0.5.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-symbolicate": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-symbolicate/-/metro-symbolicate-0.87.4.tgz",
      "integrity": "sha512-32ExdwxpA2fnQmNx4TRHqgR+RHjZetj0xyTpHvgYxvDDE82PFEzVDg19smsZu0Eniawt11MroDtGfzLeEH/7Hg==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "metro-source-map": "0.87.4",
        "nullthrows": "^1.1.1",
        "source-map": "^0.5.6",
        "vlq": "^1.0.0"
      },
      "bin": {
        "metro-symbolicate": "src/index.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-transform-plugins": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-transform-plugins/-/metro-transform-plugins-0.87.4.tgz",
      "integrity": "sha512-BSL3YdEbYpaEEtrHL6uPFwQv3gug/2OgT154Ff+1aBb74QrXt8NeJzPXdVGJX2YCGYYifOREgcpxzipvmHiWtw==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/template": "^7.28.6",
        "@babel/traverse": "^7.29.10",
        "flow-enums-runtime": "^0.0.6",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/metro-transform-worker": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-transform-worker/-/metro-transform-worker-0.87.4.tgz",
      "integrity": "sha512-x3T7np/lO1zmRPx26PmfCiM1V8k3UmwRE52BTqIv3dVtEEPuc1+oLRR3FrtdmngBEmZtzKVDLTNwx5/VcWpQMA==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/parser": "^7.29.9",
        "@babel/types": "^7.29.8",
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "flow-enums-runtime": "^0.0.6",
        "metro": "0.87.4",
        "metro-babel-transformer": "0.87.4",
        "metro-cache": "0.87.4",
        "metro-cache-key": "0.87.4",
        "metro-minify-terser": "0.87.4",
        "metro-source-map": "0.87.4",
        "metro-transform-plugins": "0.87.4",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/ob1": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/ob1/-/ob1-0.87.4.tgz",
      "integrity": "sha512-enYEmVMAg+mAf3Kl6S0BSSSJJsop8lMLPhHSRYLG5Ebc9sA7emzRjLlssD2CtIMtPxPsfXvL6OY3Y3kkZAmF/A==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/source-map": {
      "version": "0.5.7",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.5.7.tgz",
      "integrity": "sha512-LbrmJOMUSdEVxIKvdcJzQC+nQhe8FUZQTXQy6+I75skNgn3OoQ0DZA8YnFa7gp8tqtL3KPf1kmo0R5DoApeSGQ==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/@react-native/community-cli-plugin/node_modules/ws": {
      "version": "7.5.15",
      "resolved": "https://registry.npmjs.org/ws/-/ws-7.5.15.tgz",
      "integrity": "sha512-BJnqpJuX9+Jc4vWQXoqKT7rjr5k5kc6PfFjtc8MeMgZGRaEBVcMwOpXqh5JIfSnm27PDlllxHggyUvB8CSMM1g==",
      "license": "MIT",
      "engines": {
        "node": ">=8.3.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": "^5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/@react-native/debugger-frontend": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/debugger-frontend/-/debugger-frontend-0.88.2.tgz",
      "integrity": "sha512-r5yro2casktUG7vBazCBrEI8MdDJTRfEO4R+Bw1HysLgdGOh9bq5ajhRK7VhHBdtaEYJzZpah6Irv5UAGyQr9g==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/debugger-shell": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/debugger-shell/-/debugger-shell-0.88.2.tgz",
      "integrity": "sha512-k1B3RlZHk0qQUQXhCHSj4bhlGFRRbC8V6CrAlC7h1dI5EGaQxwkRSNlTwJ0cqvRBcmSVW2pL92ormaaeQs9kDQ==",
      "license": "MIT",
      "dependencies": {
        "cross-spawn": "^7.0.6",
        "debug": "^4.4.0",
        "fb-dotslash": "0.5.8"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/dev-middleware": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/dev-middleware/-/dev-middleware-0.88.2.tgz",
      "integrity": "sha512-/B32/GqJUw3VGmslSB0WHYuNMbcx04sk/FZb3yjkqzI/yBSikAP5FJjBFoqfUY8ZYrqltdT7gFtmcNwaurx27w==",
      "license": "MIT",
      "dependencies": {
        "@isaacs/ttlcache": "^1.4.1",
        "@react-native/debugger-frontend": "0.88.2",
        "@react-native/debugger-shell": "0.88.2",
        "connect": "^3.6.5",
        "debug": "^4.4.0",
        "invariant": "^2.2.4",
        "nullthrows": "^1.1.1",
        "open": "^8.4.2",
        "serve-static": "^1.16.2",
        "ws": "^7.5.10"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/dev-middleware/node_modules/ws": {
      "version": "7.5.15",
      "resolved": "https://registry.npmjs.org/ws/-/ws-7.5.15.tgz",
      "integrity": "sha512-BJnqpJuX9+Jc4vWQXoqKT7rjr5k5kc6PfFjtc8MeMgZGRaEBVcMwOpXqh5JIfSnm27PDlllxHggyUvB8CSMM1g==",
      "license": "MIT",
      "engines": {
        "node": ">=8.3.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": "^5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/@react-native/gradle-plugin": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/gradle-plugin/-/gradle-plugin-0.88.2.tgz",
      "integrity": "sha512-xNPYO7Tr+hysP10RhQELi7V7Ljn5ku446unSBpe07yVRMDy3xQSK75by99U0BM85NKh+CdMWHBFhts4IRcUMDA==",
      "license": "MIT",
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/jest-preset": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/jest-preset/-/jest-preset-0.88.2.tgz",
      "integrity": "sha512-fzZuL4WK0HR2QMha3QRymHSSloCi9cjpulq0tVIb+Cq6S6MyHdIFX0DPk0ri9ULo3iAVgtWqC+C6Z35l5e5GDw==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/create-cache-key-function": "^29.7.0",
        "@react-native/js-polyfills": "0.88.2",
        "babel-jest": "^29.7.0",
        "jest-environment-node": "^29.7.0",
        "regenerator-runtime": "^0.13.2"
      },
      "engines": {
        "node": ">= 22.13.0"
      },
      "peerDependencies": {
        "react": "^19.2.3"
      }
    },
    "node_modules/@react-native/js-polyfills": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/js-polyfills/-/js-polyfills-0.88.2.tgz",
      "integrity": "sha512-qdmrWtqwbywTUUUkIOGNYWQm/ZAGdpMEQVCjY4oBlvPdaF8SLxKhvqTX8jpPUTcJ2C6WIhDkmLEn66J0aaeBBA==",
      "license": "MIT",
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-babel-transformer": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/metro-babel-transformer/-/metro-babel-transformer-0.88.2.tgz",
      "integrity": "sha512-KEMkhUJwLvDTjPY8MQaa0Zr8KBMGjlAXCjHSvA+VXT8U+9IXmjhCqc49f2slVxToL70le82XI9Nq8yso8uAgZg==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@react-native/babel-preset": "0.88.2",
        "flow-parser": "0.327.0",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      },
      "peerDependencies": {
        "@babel/core": "*"
      }
    },
    "node_modules/@react-native/metro-config": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/metro-config/-/metro-config-0.88.2.tgz",
      "integrity": "sha512-ZCJX8cHVVfGJupWhLVSjd5mGLfVvBGmuA17d+oa0/vpiPJkeUHcV+aoWq0cMcbI6F+SQBP4BW8lgWUpDPiyzrQ==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@react-native/js-polyfills": "0.88.2",
        "@react-native/metro-babel-transformer": "0.88.2",
        "metro-config": "^0.87.1",
        "metro-runtime": "^0.87.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/flow-estree": {
      "version": "0.336.0",
      "resolved": "https://registry.npmjs.org/flow-estree/-/flow-estree-0.336.0.tgz",
      "integrity": "sha512-0VaGWHJourzh88otU5bVJ4Z/oIsD+R6yaeR0Q8t8dezsKQI/RLi5m3fNzkiLYLhJ+YwM3JRSKlOqGplOI5Yo3w==",
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/flow-parser": {
      "version": "0.336.0",
      "resolved": "https://registry.npmjs.org/flow-parser/-/flow-parser-0.336.0.tgz",
      "integrity": "sha512-O8QvQf/B3rBF+eagcc9/WMAjfJoaKckdgSd8PT/qvMIIe4ZjVKrSqV5SDnRFAKY0VrE8r5C4ADYgvYhmwkWADA==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "flow-estree": "0.336.0"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro/-/metro-0.87.4.tgz",
      "integrity": "sha512-2QbZUbAIYi6dpiE3GRGVIYasSyFYEv9/3sP5VJgZPJ45XyMem/uJc3aSjMUzlniLiRhlh1Cg5WvojZIW+UGSPg==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/code-frame": "^7.29.0",
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/parser": "^7.29.9",
        "@babel/template": "^7.28.6",
        "@babel/traverse": "^7.29.10",
        "@babel/types": "^7.29.8",
        "accepts": "^2.0.0",
        "connect": "^3.6.5",
        "debug": "^4.4.0",
        "error-stack-parser": "^2.0.6",
        "flow-enums-runtime": "^0.0.6",
        "flow-parser": "0.336.0",
        "invariant": "^2.2.4",
        "jest-worker": "^29.7.0",
        "jsc-safe-url": "^0.2.2",
        "lodash.throttle": "^4.1.1",
        "metro-babel-transformer": "0.87.4",
        "metro-cache": "0.87.4",
        "metro-cache-key": "0.87.4",
        "metro-config": "0.87.4",
        "metro-core": "0.87.4",
        "metro-file-map": "0.87.4",
        "metro-resolver": "0.87.4",
        "metro-runtime": "0.87.4",
        "metro-source-map": "0.87.4",
        "metro-symbolicate": "0.87.4",
        "metro-transform-plugins": "0.87.4",
        "metro-transform-worker": "0.87.4",
        "mime-types": "^3.0.1",
        "nullthrows": "^1.1.1",
        "serialize-error": "^2.1.0",
        "source-map": "^0.5.6",
        "throat": "^5.0.0",
        "ws": "^7.5.10",
        "yargs": "^17.6.2"
      },
      "bin": {
        "metro": "src/cli.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-babel-transformer": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-babel-transformer/-/metro-babel-transformer-0.87.4.tgz",
      "integrity": "sha512-wnQfywqATGmvHhi5oOntoGWZKbp5Xd7VPhoQ2In5cD5hKw+JbB1CjxTF7TFSJ03MjsSnKbNLS+Zo18OkUIK6NA==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/core": "^7.25.2",
        "flow-enums-runtime": "^0.0.6",
        "flow-parser": "0.336.0",
        "metro-cache-key": "0.87.4",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-cache": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-cache/-/metro-cache-0.87.4.tgz",
      "integrity": "sha512-Oqh8FrwZZYdxps7VXCIciGYfdydwx4Jd3OCQQXSYK5sd1eSZ4YX7UMvlAoLac1S6lIf2XDh9wIEAZd98mJuuCw==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "exponential-backoff": "^3.1.1",
        "flow-enums-runtime": "^0.0.6",
        "https-proxy-agent": "^7.0.5",
        "metro-core": "0.87.4"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-cache-key": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-cache-key/-/metro-cache-key-0.87.4.tgz",
      "integrity": "sha512-laI93z6XRdGYZEYTwNasfp7rH1h7XS6pUPdI10Sew6HDTebZu6xHE0kDzUDL+Ha4WXFCg0ianaydn02emoq25Q==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-config": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-config/-/metro-config-0.87.4.tgz",
      "integrity": "sha512-U8TxrQGkV1/Ao1nJ7yI7fm2DGXYtfb+RJDZMtBuyhysjA/MoiuJAg8gYCPe+2yNidDE+miiSKsH/BHPsl1ZnJw==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "connect": "^3.6.5",
        "flow-enums-runtime": "^0.0.6",
        "jest-validate": "^29.7.0",
        "metro": "0.87.4",
        "metro-cache": "0.87.4",
        "metro-core": "0.87.4",
        "metro-runtime": "0.87.4"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-core": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-core/-/metro-core-0.87.4.tgz",
      "integrity": "sha512-4zA7UfWn3IqJaGPvV2CHbjUBMWELCjcJR6/WBL9D3xKhGrcO5XboXFgoi+VfqEHe0GJyZqtooq1dydbxfNDiCg==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "lodash.throttle": "^4.1.1",
        "metro-resolver": "0.87.4"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-file-map": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-file-map/-/metro-file-map-0.87.4.tgz",
      "integrity": "sha512-DFgTgrCO5ax9WSrAJ6b03rtxsWiEBFQGEo9GbVl7WU1IYDcKufEt+4GjSjHPn9rkV0V47QDYSpPZEKCrSPPs/w==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "debug": "^4.4.0",
        "fb-watchman": "^2.0.0",
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "jest-worker": "^29.7.0",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-minify-terser": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-minify-terser/-/metro-minify-terser-0.87.4.tgz",
      "integrity": "sha512-IUCzQ76js1ZKUPFoF8OBis9ilvlDY7AbJpUYSzeQpKJFqCbENYYm0WtCZFruYbhPrHymSalzL/iWv1S51pJNag==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "terser": "^5.15.0"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-resolver": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-resolver/-/metro-resolver-0.87.4.tgz",
      "integrity": "sha512-SyIk/ny/qb2k90m1q6XscRdA/yD+jI3sBT9c1L+303+hnsS5wVTOlnhOq49VITx212QIoQlSr/QvCsmwsRjpVg==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-runtime": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-runtime/-/metro-runtime-0.87.4.tgz",
      "integrity": "sha512-GO8dVbAPPRdw7/gZ8zFm0Ooc9O1sDWDe5zWh4oknuigodQvC3E7+VT0Kzd4guAocBpOa3sSy9ebTqmNfhSYixg==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/runtime": "^7.25.0",
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-source-map": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-source-map/-/metro-source-map-0.87.4.tgz",
      "integrity": "sha512-1R9qlUS4GPqYhrAA0s15LQj6PhDVuCniGHm97IGef3+eFQdcgQ/VBf+oTN7ll7NUgi1YZbAyv/baP4dEGF0JVw==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/traverse": "^7.29.10",
        "@babel/types": "^7.29.8",
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "metro-symbolicate": "0.87.4",
        "nullthrows": "^1.1.1",
        "ob1": "0.87.4",
        "source-map": "^0.5.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-symbolicate": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-symbolicate/-/metro-symbolicate-0.87.4.tgz",
      "integrity": "sha512-32ExdwxpA2fnQmNx4TRHqgR+RHjZetj0xyTpHvgYxvDDE82PFEzVDg19smsZu0Eniawt11MroDtGfzLeEH/7Hg==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "metro-source-map": "0.87.4",
        "nullthrows": "^1.1.1",
        "source-map": "^0.5.6",
        "vlq": "^1.0.0"
      },
      "bin": {
        "metro-symbolicate": "src/index.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-transform-plugins": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-transform-plugins/-/metro-transform-plugins-0.87.4.tgz",
      "integrity": "sha512-BSL3YdEbYpaEEtrHL6uPFwQv3gug/2OgT154Ff+1aBb74QrXt8NeJzPXdVGJX2YCGYYifOREgcpxzipvmHiWtw==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/template": "^7.28.6",
        "@babel/traverse": "^7.29.10",
        "flow-enums-runtime": "^0.0.6",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/metro-transform-worker": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-transform-worker/-/metro-transform-worker-0.87.4.tgz",
      "integrity": "sha512-x3T7np/lO1zmRPx26PmfCiM1V8k3UmwRE52BTqIv3dVtEEPuc1+oLRR3FrtdmngBEmZtzKVDLTNwx5/VcWpQMA==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/parser": "^7.29.9",
        "@babel/types": "^7.29.8",
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "flow-enums-runtime": "^0.0.6",
        "metro": "0.87.4",
        "metro-babel-transformer": "0.87.4",
        "metro-cache": "0.87.4",
        "metro-cache-key": "0.87.4",
        "metro-minify-terser": "0.87.4",
        "metro-source-map": "0.87.4",
        "metro-transform-plugins": "0.87.4",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/ob1": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/ob1/-/ob1-0.87.4.tgz",
      "integrity": "sha512-enYEmVMAg+mAf3Kl6S0BSSSJJsop8lMLPhHSRYLG5Ebc9sA7emzRjLlssD2CtIMtPxPsfXvL6OY3Y3kkZAmF/A==",
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/source-map": {
      "version": "0.5.7",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.5.7.tgz",
      "integrity": "sha512-LbrmJOMUSdEVxIKvdcJzQC+nQhe8FUZQTXQy6+I75skNgn3OoQ0DZA8YnFa7gp8tqtL3KPf1kmo0R5DoApeSGQ==",
      "license": "BSD-3-Clause",
      "peer": true,
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/@react-native/metro-config/node_modules/ws": {
      "version": "7.5.15",
      "resolved": "https://registry.npmjs.org/ws/-/ws-7.5.15.tgz",
      "integrity": "sha512-BJnqpJuX9+Jc4vWQXoqKT7rjr5k5kc6PfFjtc8MeMgZGRaEBVcMwOpXqh5JIfSnm27PDlllxHggyUvB8CSMM1g==",
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=8.3.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": "^5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/@react-native/normalize-colors": {
      "version": "0.88.1",
      "resolved": "https://registry.npmjs.org/@react-native/normalize-colors/-/normalize-colors-0.88.1.tgz",
      "integrity": "sha512-2SAKiLyZRf+peBLkhhJWGY5vC26w1Uj9QBgUZvjAnOxjgeEKUGBE5riPS0R7+YoqSrRL0w8ucwZB4M+vvy9HMg==",
      "license": "MIT"
    },
    "node_modules/@react-native/virtualized-lists": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/virtualized-lists/-/virtualized-lists-0.88.2.tgz",
      "integrity": "sha512-FDrJMuWUPy5bGE+j46pW1iJH+0BPdTR3GXLZK8ZEHSH3CqGkAeW2TmgI3gjmmgr7Co/rLoCs65e/o9zuAD6TZw==",
      "license": "MIT",
      "dependencies": {
        "invariant": "^2.2.4",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      },
      "peerDependencies": {
        "@types/react": "^19.2.0",
        "react": "*",
        "react-native": "0.88.2"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        }
      }
    },
    "node_modules/@react-navigation/bottom-tabs": {
      "version": "7.23.0",
      "resolved": "https://registry.npmjs.org/@react-navigation/bottom-tabs/-/bottom-tabs-7.23.0.tgz",
      "integrity": "sha512-YbLOunotVJpgPsk40FbxdrY21LSEUrACW4njmc0/x0V20mcmJJORNfwRYQ5yKnKVb67ksOC/k6BOsaymDflw6g==",
      "license": "MIT",
      "dependencies": {
        "@react-navigation/elements": "^2.9.48",
        "color": "^4.2.3",
        "sf-symbols-typescript": "^2.1.0"
      },
      "peerDependencies": {
        "@react-navigation/native": "^7.5.4",
        "react": ">= 18.2.0",
        "react-native": "*",
        "react-native-safe-area-context": ">= 4.0.0",
        "react-native-screens": ">= 4.0.0"
      }
    },
    "node_modules/@react-navigation/core": {
      "version": "7.25.2",
      "resolved": "https://registry.npmjs.org/@react-navigation/core/-/core-7.25.2.tgz",
      "integrity": "sha512-ltWY6zOFvkW5NuuyqdPiNvIEiBoc/CUxrN9BPEU79cfAREdGBOuk34xPNRk8N4+eozABD9tBjDtAGlTIjRYfHw==",
      "license": "MIT",
      "dependencies": {
        "@react-navigation/routers": "^7.6.6",
        "escape-string-regexp": "^4.0.0",
        "fast-deep-equal": "^3.1.3",
        "react-is": "^19.3.1",
        "use-latest-callback": "^0.2.4"
      },
      "peerDependencies": {
        "react": ">= 18.2.0"
      }
    },
    "node_modules/@react-navigation/elements": {
      "version": "2.9.48",
      "resolved": "https://registry.npmjs.org/@react-navigation/elements/-/elements-2.9.48.tgz",
      "integrity": "sha512-PLqOme3XVUB5zPvXHPngsJZYQ2E7Im+48g9kRfaesc3ymXXiZjqlYQsmKNR503WzGztHhvLSMnsP/YhvfqnJNA==",
      "license": "MIT",
      "dependencies": {
        "color": "^4.2.3",
        "use-latest-callback": "^0.2.4",
        "use-sync-external-store": "^1.7.0"
      },
      "peerDependencies": {
        "@react-native-masked-view/masked-view": ">= 0.2.0",
        "@react-navigation/native": "^7.5.4",
        "react": ">= 18.2.0",
        "react-native": "*",
        "react-native-safe-area-context": ">= 4.0.0"
      },
      "peerDependenciesMeta": {
        "@react-native-masked-view/masked-view": {
          "optional": true
        }
      }
    },
    "node_modules/@react-navigation/native": {
      "version": "7.5.4",
      "resolved": "https://registry.npmjs.org/@react-navigation/native/-/native-7.5.4.tgz",
      "integrity": "sha512-MRKXDQBcz5EHFB9ky9sP8DRzNSQTsPNfz53NVYU+MPockb6yCsqGao+v6Fl96jA6H+SARPlJo4kd+QwFn1hBgA==",
      "license": "MIT",
      "dependencies": {
        "@react-navigation/core": "^7.25.2",
        "escape-string-regexp": "^4.0.0",
        "fast-deep-equal": "^3.1.3",
        "nanoid": "^3.3.20",
        "standard-navigation": "^0.0.9",
        "use-latest-callback": "^0.2.4"
      },
      "peerDependencies": {
        "react": ">= 18.2.0",
        "react-native": "*"
      }
    },
    "node_modules/@react-navigation/native-stack": {
      "version": "7.21.3",
      "resolved": "https://registry.npmjs.org/@react-navigation/native-stack/-/native-stack-7.21.3.tgz",
      "integrity": "sha512-l1tibqJ/FgCUrEn1VBND7CAEm5pqIr5OMRU0UvD+ljK5QCIrho4/13loFTnJz/scZgmJfnWBSxSMzttCYbHPQg==",
      "license": "MIT",
      "dependencies": {
        "@react-navigation/elements": "^2.9.48",
        "color": "^4.2.3",
        "sf-symbols-typescript": "^2.1.0"
      },
      "peerDependencies": {
        "@react-navigation/native": "^7.5.4",
        "react": ">= 18.2.0",
        "react-native": "*",
        "react-native-safe-area-context": ">= 4.0.0",
        "react-native-screens": ">= 4.0.0"
      }
    },
    "node_modules/@react-navigation/routers": {
      "version": "7.6.6",
      "resolved": "https://registry.npmjs.org/@react-navigation/routers/-/routers-7.6.6.tgz",
      "integrity": "sha512-h7YSfGDkgsJgivbxUeYS5nw2SXiPT2Y951k3lEnSKUEViaR6xbSOEl3WqPiJPagQCzt89dAM8T/N/NR/t+1uMg==",
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20"
      }
    },
    "node_modules/@sinclair/typebox": {
      "version": "0.27.12",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.27.12.tgz",
      "integrity": "sha512-hhyNJ+nbR6ZR7pToHvllEFun9TL0sbL+tk/ON75lo+Xas054uez98qRbsuNt7MBCyZKK4+8Yli/OAGZhmfBZ/g==",
      "license": "MIT"
    },
    "node_modules/@sinonjs/commons": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/@sinonjs/commons/-/commons-3.0.1.tgz",
      "integrity": "sha512-K3mCHKQ9sVh8o1C9cxkwxaOmXoAMlDxC1mYyHrjqOWEcBjYr76t96zL2zlj5dUGZ3HSw240X1qgH3Mjf1yJWpQ==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "type-detect": "4.0.8"
      }
    },
    "node_modules/@sinonjs/fake-timers": {
      "version": "10.3.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-10.3.0.tgz",
      "integrity": "sha512-V4BG07kuYSUkTCSBHG8G8TNhM+F19jXFWnQtzj+we8DrkpSBCee9Z3Ms8yiGer/dlmhe35/Xdgyo3/0rQKg7YA==",
      "dev": true,
      "license": "BSD-3-Clause",
      "peer": true,
      "dependencies": {
        "@sinonjs/commons": "^3.0.0"
      }
    },
    "node_modules/@testing-library/react-native": {
      "version": "14.1.1",
      "resolved": "https://registry.npmjs.org/@testing-library/react-native/-/react-native-14.1.1.tgz",
      "integrity": "sha512-93qSPzqiZhSttjmLNYo8kl/2eSNGvue+/l9ovox981DzdvRbu9FhnikZb2mcwHFlzGaD2VDjTgpjsLWcZAYS+A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "jest-matcher-utils": "^30.4.1",
        "picocolors": "^1.1.1",
        "pretty-format": "^30.4.1",
        "redent": "^3.0.0"
      },
      "engines": {
        "node": "^22.13.0 || >=24"
      },
      "peerDependencies": {
        "jest": ">=29.0.0",
        "react": ">=19.0.0",
        "react-native": ">=0.78",
        "test-renderer": "^1.0.0"
      },
      "peerDependenciesMeta": {
        "jest": {
          "optional": true
        }
      }
    },
    "node_modules/@types/babel__core": {
      "version": "7.20.5",
      "resolved": "https://registry.npmjs.org/@types/babel__core/-/babel__core-7.20.5.tgz",
      "integrity": "sha512-qoQprZvz5wQFJwMDqeseRXWv3rqMvhgpbXFfVyWhbx9X47POIA6i/+dXefEmZKoAgOaTdaIgNSMqMIU61yRyzA==",
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.20.7",
        "@babel/types": "^7.20.7",
        "@types/babel__generator": "*",
        "@types/babel__template": "*",
        "@types/babel__traverse": "*"
      }
    },
    "node_modules/@types/babel__generator": {
      "version": "7.27.1",
      "resolved": "https://registry.npmjs.org/@types/babel__generator/-/babel__generator-7.27.1.tgz",
      "integrity": "sha512-KQmpJ5FrfariHVkTg8oN3AGmEaJLXXLLHain6TMy2Y6P+Lak/Kjro0TZUsclHnNYxZVr9d96aPVJ4dj6nTQh2g==",
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.0.0"
      }
    },
    "node_modules/@types/babel__template": {
      "version": "7.4.4",
      "resolved": "https://registry.npmjs.org/@types/babel__template/-/babel__template-7.4.4.tgz",
      "integrity": "sha512-h/NUaSyG5EyxBIp8YRxo4RMe2/qQgvyowRwVMzhYhBCONbW8PUsg4lkFMrhgZhUe5z3L3MiLDuvyJ/CaPa2A8A==",
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.1.0",
        "@babel/types": "^7.0.0"
      }
    },
    "node_modules/@types/babel__traverse": {
      "version": "7.28.0",
      "resolved": "https://registry.npmjs.org/@types/babel__traverse/-/babel__traverse-7.28.0.tgz",
      "integrity": "sha512-8PvcXf70gTDZBgt9ptxJ8elBeBjcLOAcOtoO/mPJjtji1+CdGbHgm77om1GrsPxsiE+uXIpNSK64UYaIwQXd4Q==",
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.28.2"
      }
    },
    "node_modules/@types/connect": {
      "version": "3.4.38",
      "resolved": "https://registry.npmjs.org/@types/connect/-/connect-3.4.38.tgz",
      "integrity": "sha512-K6uROf1LD88uDQqJCktA4yzL1YYAK6NgfsI0v/mTgyPKWsX1CnJ0XPSDhViejru1GcRkLWb8RlzFYJRqGUbaug==",
      "license": "MIT",
      "dependencies": {
        "@types/node": "*"
      }
    },
    "node_modules/@types/graceful-fs": {
      "version": "4.1.9",
      "resolved": "https://registry.npmjs.org/@types/graceful-fs/-/graceful-fs-4.1.9.tgz",
      "integrity": "sha512-olP3sd1qOEe5dXTSaFvQG+02VdRXcdytWLAZsAq1PecU8uqQAhkrnbli7DagjtXKW/Bl7YJbUsa8MPcuc8LHEQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@types/node": "*"
      }
    },
    "node_modules/@types/istanbul-lib-coverage": {
      "version": "2.0.6",
      "resolved": "https://registry.npmjs.org/@types/istanbul-lib-coverage/-/istanbul-lib-coverage-2.0.6.tgz",
      "integrity": "sha512-2QF/t/auWm0lsy8XtKVPG19v3sSOQlJe/YHZgfjb/KBBHOGSV+J2q/S671rcq9uTBrLAXmZpqJiaQbMT+zNU1w==",
      "license": "MIT"
    },
    "node_modules/@types/istanbul-lib-report": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/@types/istanbul-lib-report/-/istanbul-lib-report-3.0.3.tgz",
      "integrity": "sha512-NQn7AHQnk/RSLOxrBbGyJM/aVQ+pjj5HCgasFxc0K/KhoATfQ/47AyUl15I2yBUpihjmas+a+VJBOqecrFH+uA==",
      "license": "MIT",
      "dependencies": {
        "@types/istanbul-lib-coverage": "*"
      }
    },
    "node_modules/@types/istanbul-reports": {
      "version": "3.0.4",
      "resolved": "https://registry.npmjs.org/@types/istanbul-reports/-/istanbul-reports-3.0.4.tgz",
      "integrity": "sha512-pk2B1NWalF9toCRu6gjBzR69syFjP4Od8WRAX+0mmf9lAjCRicLOWc+ZrxZHx/0XRjotgkF9t6iaMJ+aXcOdZQ==",
      "license": "MIT",
      "dependencies": {
        "@types/istanbul-lib-report": "*"
      }
    },
    "node_modules/@types/jest": {
      "version": "30.0.0",
      "resolved": "https://registry.npmjs.org/@types/jest/-/jest-30.0.0.tgz",
      "integrity": "sha512-XTYugzhuwqWjws0CVz8QpM36+T+Dz5mTEBKhNs/esGLnCIlGdRy+Dq78NRjd7ls7r8BC8ZRMOrKlkO1hU0JOwA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "expect": "^30.0.0",
        "pretty-format": "^30.0.0"
      }
    },
    "node_modules/@types/jsdom": {
      "version": "21.1.7",
      "resolved": "https://registry.npmjs.org/@types/jsdom/-/jsdom-21.1.7.tgz",
      "integrity": "sha512-yOriVnggzrnQ3a9OKOCxaVuSug3w3/SbOj5i7VwXWZEyUNl3bLF9V3MfxGbZKuwqJOQyRfqXyROBB1CoZLFWzA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@types/tough-cookie": "*",
        "parse5": "^7.0.0"
      }
    },
    "node_modules/@types/node": {
      "version": "26.6.12",
      "resolved": "https://registry.npmjs.org/@types/node/-/node-26.6.12.tgz",
      "integrity": "sha512-h66s0eBOU3ft10iH445vz5xkINr7pxStqYUwrKDsTPlSFX8cpr95NvPL7//EXRZSWHAS5lhQMp+sRWO5a3teXg==",
      "license": "MIT",
      "dependencies": {
        "undici-types": "~8.9.0"
      }
    },
    "node_modules/@types/react": {
      "version": "19.3.4",
      "resolved": "https://registry.npmjs.org/@types/react/-/react-19.3.4.tgz",
      "integrity": "sha512-T+yZThgNTZ3fbdj82vUZZMO8JtHd6YiHXHhd65LkIyi8wrWmc3rMXgQsFM0M7AqNqkr+A0Yvvg9+Do6MlK5GbA==",
      "license": "MIT",
      "dependencies": {
        "csstype": "^3.2.2"
      }
    },
    "node_modules/@types/react-reconciler": {
      "version": "0.34.1",
      "resolved": "https://registry.npmjs.org/@types/react-reconciler/-/react-reconciler-0.34.1.tgz",
      "integrity": "sha512-XAzeH3rARrfApMETpkcFmfJQRS3rPpXsSR/XA8H3sV8WgA0bp6UE7sLNM92l1ZbCclUKmrH28Ik2fSejh9UxRg==",
      "dev": true,
      "license": "MIT",
      "peerDependencies": {
        "@types/react": "*"
      }
    },
    "node_modules/@types/react-test-renderer": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/@types/react-test-renderer/-/react-test-renderer-19.3.1.tgz",
      "integrity": "sha512-9AwMfeBOcXsN5kC4oAauNTOKEwqLHtc69tkJC2CihQ5fCELDwzfQvookvtyaxm6i+vc5LLD0V5OLB8arzY8Smw==",
      "license": "MIT",
      "dependencies": {
        "@types/react": "*"
      }
    },
    "node_modules/@types/source-map": {
      "version": "0.5.2",
      "resolved": "https://registry.npmjs.org/@types/source-map/-/source-map-0.5.2.tgz",
      "integrity": "sha512-++w4WmMbk3dS3UeHGzAG+xJOSz5Xqtjys/TBkqG3qp3SeWE7Wwezqe5eB7B51cxUyh4PW7bwVotpsLdBK0D8cw==",
      "license": "MIT"
    },
    "node_modules/@types/stack-utils": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/@types/stack-utils/-/stack-utils-2.0.3.tgz",
      "integrity": "sha512-9aEbYZ3TbYMznPdcdr3SmIrLXwC/AKZXQeCf9Pgao5CKb8CyHuEX5jzWPTkvregvhRJHcpRO6BFoGW9ycaOkYw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/tough-cookie": {
      "version": "4.0.5",
      "resolved": "https://registry.npmjs.org/@types/tough-cookie/-/tough-cookie-4.0.5.tgz",
      "integrity": "sha512-/Ad8+nIOV7Rl++6f1BdKxFSMgmoqEoYbHRpPcx3JEfv8VRsQe9Z4mCXeJBzxs7mbHY/XOZZuXlRNfhpVPbs6ZA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@types/ws": {
      "version": "7.4.7",
      "resolved": "https://registry.npmjs.org/@types/ws/-/ws-7.4.7.tgz",
      "integrity": "sha512-JQbbmxZTZehdc2iszGKs5oC3NFnjeay7mtAWrdt7qNtAVK0g19muApzAy4bm9byz79xa2ZnO/BOBC2R8RC5Lww==",
      "license": "MIT",
      "dependencies": {
        "@types/node": "*"
      }
    },
    "node_modules/@types/yargs": {
      "version": "17.0.35",
      "resolved": "https://registry.npmjs.org/@types/yargs/-/yargs-17.0.35.tgz",
      "integrity": "sha512-qUHkeCyQFxMXg79wQfTtfndEC+N9ZZg76HJftDJp+qH2tV7Gj4OJi7l+PiWwJ+pWtW8GwSmqsDj/oymhrTWXjg==",
      "license": "MIT",
      "dependencies": {
        "@types/yargs-parser": "*"
      }
    },
    "node_modules/@types/yargs-parser": {
      "version": "21.0.3",
      "resolved": "https://registry.npmjs.org/@types/yargs-parser/-/yargs-parser-21.0.3.tgz",
      "integrity": "sha512-I4q9QU9MQv4oEOz4tAHJtNz1cwuLxn2F3xcc2iV5WdqLPpUnj30aUuxt1mAxYTG+oe8CZMV/+6rU4S4gRDzqtQ==",
      "license": "MIT"
    },
    "node_modules/@ungap/structured-clone": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@ungap/structured-clone/-/structured-clone-1.4.0.tgz",
      "integrity": "sha512-1mEZtMKPM09vDmQt5y7YvmN2+DFTP7Tg0EWXdic8/C6VRnpb33e4ghisCIE3WZjsE2N8mf+QV1Zqh7ZFYLWInQ==",
      "license": "ISC"
    },
    "node_modules/@unrs/resolver-binding-android-arm-eabi": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-android-arm-eabi/-/resolver-binding-android-arm-eabi-1.13.0.tgz",
      "integrity": "sha512-60E5mvmIiW+i1E/HYeSX4iE4A8s9NJSGYPu7UM0DJght1c2tTkWwuyDyAwzsEXhKM/XbbndfnTiXdfrf27d2hw==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@unrs/resolver-binding-android-arm64": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-android-arm64/-/resolver-binding-android-arm64-1.13.0.tgz",
      "integrity": "sha512-qlh/JR3Tuy1cJ7xtf5pR4ykvLiK6os7X7EL2+zXZbrVc/s+yB8DoFdQrCAW9/a2TOxPVbR7QVNpkPWh7UWIsEQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@unrs/resolver-binding-darwin-arm64": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-darwin-arm64/-/resolver-binding-darwin-arm64-1.13.0.tgz",
      "integrity": "sha512-yynnnnJXUC99WeD1GfvuXPKsKNfvgzGYC2eRayFnUfsHVROjqrbFOkFQLZiSx1H8+PLy5BzU8vqyPyLqbRfeBQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@unrs/resolver-binding-darwin-x64": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-darwin-x64/-/resolver-binding-darwin-x64-1.13.0.tgz",
      "integrity": "sha512-t8PXE0Ip9tmGyhRlfVsnEbzGM5iSvJIeNIXciUACjzpg0mmPs13fGv2x7W8sBa0S8zbIiohxKXS9fL/LXW/ERQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@unrs/resolver-binding-freebsd-x64": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-freebsd-x64/-/resolver-binding-freebsd-x64-1.13.0.tgz",
      "integrity": "sha512-qdtl9GDWDoDx6rhzF4RU5SJutV3lcLOiTiyqD6nBxYfEO6lAgLNukfrA+HJ2u2OiyWvV8JW5iEWD3LoONw7lYA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-arm-gnueabihf": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-arm-gnueabihf/-/resolver-binding-linux-arm-gnueabihf-1.13.0.tgz",
      "integrity": "sha512-VrMUVwdrScTarsh4B6aUhTtziUavSlglo4Hi8XZ6CpAe4+j3nquY+XoP+tYkiSBDsXZ8386ne4pv4YYYBNi02w==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-arm-musleabihf": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-arm-musleabihf/-/resolver-binding-linux-arm-musleabihf-1.13.0.tgz",
      "integrity": "sha512-zSbTVwaxiTC+zYJ9xVNTC6c+BYO/kOV/odcTI3bHuFFXa+XmjLoUkb/8UxsZeU5YF4K000m17wrXoTblNWuzOg==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-arm64-gnu": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-arm64-gnu/-/resolver-binding-linux-arm64-gnu-1.13.0.tgz",
      "integrity": "sha512-Z/Rax87moZHsuvJ8awdfP+zrMlsCt3d7mggUPIiPe32KpeagimyzJWnZSMQoV67an9uVQghyh92Pc0VprITnYA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-arm64-musl": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-arm64-musl/-/resolver-binding-linux-arm64-musl-1.13.0.tgz",
      "integrity": "sha512-oUzXz8hNvFLNEAag8lBKJe1euiV2dmGHAR+eQ5fNpsZO0F1K7IMRb4J6pqYsd7uLMRQNPiu5A1WKUJHbFLWbbw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-loong64-gnu": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-loong64-gnu/-/resolver-binding-linux-loong64-gnu-1.13.0.tgz",
      "integrity": "sha512-BxhGYvZBg0YrvNOeSEGR3eNklwXYy0mUJk7oeGJvZoQMKM68zYvbbf52+fQI3Le4X0fW276FTKIoTwjpMob80A==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-loong64-musl": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-loong64-musl/-/resolver-binding-linux-loong64-musl-1.13.0.tgz",
      "integrity": "sha512-nZcIuup9Ar3gAlqoZfX/KW6x83TMI11tLpCjldZG5M1KeY8qNUPNJJ71+sPvG8HMBpoh+ix1pAm5gkMFvcSAcQ==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-ppc64-gnu": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-ppc64-gnu/-/resolver-binding-linux-ppc64-gnu-1.13.0.tgz",
      "integrity": "sha512-AG6AgdDrkRNjAPwD/cftFJGgZUWCiJX+E8vpYCDEnwFHLTHZ7ppBiU6/vyPPwrfjcPUPQCDbbxE/eZUXsx49jQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-riscv64-gnu": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-riscv64-gnu/-/resolver-binding-linux-riscv64-gnu-1.13.0.tgz",
      "integrity": "sha512-6vOqYGcAmzpRWpUURWutzvpf1qJ6eOu5cfYObdtPJnzZ0+Kw4cw+ZkZJqIYEh8fPuTBwSYDL/FwlUhma1G/JVQ==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-riscv64-musl": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-riscv64-musl/-/resolver-binding-linux-riscv64-musl-1.13.0.tgz",
      "integrity": "sha512-4HeIn0S2KVUowK0A+EweXrDvZ8CKHEfTtif0kx9vt3ORNsqcXNFFIFnHE0tizma3/Gt5OGrU2ovYNuj+D/bN4g==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-s390x-gnu": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-s390x-gnu/-/resolver-binding-linux-s390x-gnu-1.13.0.tgz",
      "integrity": "sha512-JfkvqY7NZbxyhexLE+g6Z8Hsx4utHOGaVazAVghPiBn8Upw2iERZPpKYnW1FBVU4WStv/BiIsoK/Muke0E7asA==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-x64-gnu": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-x64-gnu/-/resolver-binding-linux-x64-gnu-1.13.0.tgz",
      "integrity": "sha512-iwjLeVdZo/8v5OKAeRIC+4VQV045t1EPZr5B/AVLgUQ04IdtNthWzg6not2cNjZgH2gHpSf4fOXMmN83aLO1FA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-linux-x64-musl": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-linux-x64-musl/-/resolver-binding-linux-x64-musl-1.13.0.tgz",
      "integrity": "sha512-TOh1fqOjyq1OPoht3BDLd7Y+HeMJRwd5g2VNmCQclknEbjp4py5GFRmT4L/rOybF5Af8q0LT9zHs2WGkwlqtrw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@unrs/resolver-binding-openharmony-arm64": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-openharmony-arm64/-/resolver-binding-openharmony-arm64-1.13.0.tgz",
      "integrity": "sha512-3T2MNtF2dd1yjaXCVqrsi+/3VZeksEzU1hygPzqqkBLVVjn+2iJzXEkxxCKIVFrWnpmEbazeHJp/ruYD0RUVWA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ]
    },
    "node_modules/@unrs/resolver-binding-win32-arm64-msvc": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-win32-arm64-msvc/-/resolver-binding-win32-arm64-msvc-1.13.0.tgz",
      "integrity": "sha512-hKWfSLiN3L4cIxg0jrpyP/66AXLTcyD37jmSn//rGdOUYGlizYxTEFdJ+GZbp2NnaML3YS/A73nCysze8FaJdg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@unrs/resolver-binding-win32-ia32-msvc": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-win32-ia32-msvc/-/resolver-binding-win32-ia32-msvc-1.13.0.tgz",
      "integrity": "sha512-N4gDKkDoiyIQEcn3vTqe2ksRxUAtBvQ8c5TiT+WonSa6FHgCAY5+RggnZ134hXJoRj57JEjv4/m+i/pAKHWrTQ==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@unrs/resolver-binding-win32-x64-msvc": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/@unrs/resolver-binding-win32-x64-msvc/-/resolver-binding-win32-x64-msvc-1.13.0.tgz",
      "integrity": "sha512-DpLMlAqlrk4zBVK3DiDjwKD0oq7pZNy+8BiIBRuByqb6dm5jsdoLMhIiyh/xR7+WejaW/1Ui+XgbgMNa4+zWJg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@xmldom/xmldom": {
      "version": "0.8.15",
      "resolved": "https://registry.npmjs.org/@xmldom/xmldom/-/xmldom-0.8.15.tgz",
      "integrity": "sha512-/5NV/vDALVFDXgLmfsy9TRCBlKwO2LNBFzpzvb9iIj+jR+eSc6DLYYvVOdivT/jm7MtU6TebYuRmzEOI7w40UA==",
      "license": "MIT",
      "engines": {
        "node": ">=10.0.0"
      }
    },
    "node_modules/2g": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/2g/-/2g-1.0.1.tgz",
      "integrity": "sha512-+uViadKOS/wwR4pFu5g8TPn3QHpKqoX19JHCnp8k/3cLpImdcXozwvZA6Q/5PeW3AcU8neL8faaMidBcv7o8CA==",
      "license": "MIT",
      "bin": {
        "2g": "bin/cli.js"
      },
      "peerDependencies": {
        "typescript": ">=5.8.0"
      },
      "peerDependenciesMeta": {
        "typescript": {
          "optional": true
        }
      }
    },
    "node_modules/abort-controller": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/abort-controller/-/abort-controller-3.0.0.tgz",
      "integrity": "sha512-h8lQ8tacZYnR3vNQTgibj+tODHI5/+l06Au2Pcriv/Gmet0eaj4TwWH41sO9wnHDiQsEj19q0drzdWdeAHtweg==",
      "license": "MIT",
      "dependencies": {
        "event-target-shim": "^5.0.0"
      },
      "engines": {
        "node": ">=6.5"
      }
    },
    "node_modules/accepts": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/accepts/-/accepts-2.0.0.tgz",
      "integrity": "sha512-5cvg6CtKwfgdmVqY1WIiXKc3Q1bkRqGLi+2W/6ao+6Y7gu/RCwRuAhGEzh5B4KlszSuTLgZYuqFqo5bImjNKng==",
      "license": "MIT",
      "dependencies": {
        "mime-types": "^3.0.0",
        "negotiator": "^1.0.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/acorn": {
      "version": "8.19.2",
      "resolved": "https://registry.npmjs.org/acorn/-/acorn-8.19.2.tgz",
      "integrity": "sha512-UlXz1bm+5jr58+6wbIbp2doUeFW8j+aQzLQjdP5o3jymYJ4GzQcYgqEKrMXG+4GSaQ3UB6pF6TmtxQwLmLq6gA==",
      "license": "MIT",
      "bin": {
        "acorn": "bin/acorn"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/agent-base": {
      "version": "7.1.4",
      "resolved": "https://registry.npmjs.org/agent-base/-/agent-base-7.1.4.tgz",
      "integrity": "sha512-MnA+YT8fwfJPgBx3m60MNqakm30XOkyIoH1y6huTQvC0PwZG7ki8NacLBcrPbNoo8vEZy7Jpuk7+jMO+CUovTQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/agent-cli-detector": {
      "version": "0.1.8",
      "resolved": "https://registry.npmjs.org/agent-cli-detector/-/agent-cli-detector-0.1.8.tgz",
      "integrity": "sha512-o9iM2eTePg7zrZQNoC80Dgljvz53u6MT0EPeBshRKipEl2K3825mthxQCGsYkHob7pFZ/VCwKXMJJ5qa8Z44EA==",
      "license": "MIT",
      "bin": {
        "agent-cli-detector": "dist/cli.js"
      },
      "engines": {
        "node": ">=18.18"
      }
    },
    "node_modules/anser": {
      "version": "1.4.10",
      "resolved": "https://registry.npmjs.org/anser/-/anser-1.4.10.tgz",
      "integrity": "sha512-hCv9AqTQ8ycjpSd3upOJd7vFwW1JaoYQ7tpham03GJ1ca8/65rqn0RpaWpItOAd6ylW9wAw6luXYPJIyPFVOww==",
      "license": "MIT"
    },
    "node_modules/ansi-escapes": {
      "version": "4.3.2",
      "resolved": "https://registry.npmjs.org/ansi-escapes/-/ansi-escapes-4.3.2.tgz",
      "integrity": "sha512-gKXj5ALrKWQLsYG9jlTRmR/xKluxHV+Z9QEwNIgCfM1/uwPMCuzVVnh5mwTd+OuBZcwSIMbqssNWRm1lE51QaQ==",
      "license": "MIT",
      "dependencies": {
        "type-fest": "^0.21.3"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/ansi-regex": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-5.0.1.tgz",
      "integrity": "sha512-quJQXlTSUGL2LH9SUXo8VwsY4soanhgo6LNSm84E1LBcE8s3O0wpdiRzyR9z/ZZJMlMWv37qOOb9pdJlMUEKFQ==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/ansi-styles": {
      "version": "4.3.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-4.3.0.tgz",
      "integrity": "sha512-zbB9rCJAT1rbjiVDb2hqKFHNYLxgtk8NURxZ3IZwD3F6NtxbXZQCnnSi1Lkx+IDohdPlFp222wVALIheZJQSEg==",
      "license": "MIT",
      "dependencies": {
        "color-convert": "^2.0.1"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/anymatch": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/anymatch/-/anymatch-3.1.3.tgz",
      "integrity": "sha512-KMReFUr0B4t+D+OBkjR3KYqvocp2XaSzO55UcB6mgQMd3KbcE+mWTyvVV7D/zsdEbNnV6acZUutkiHQXvTr1Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "normalize-path": "^3.0.0",
        "picomatch": "^2.0.4"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/anymatch/node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/arg": {
      "version": "5.0.2",
      "resolved": "https://registry.npmjs.org/arg/-/arg-5.0.2.tgz",
      "integrity": "sha512-PYjyFOLKQ9y57JvQ6QLo8dAgNqswh8M1RMJYdQduT6xbWSgK36P/Z/v+p888pM69jMMfS8Xd8F6I1kQ/I9HUGg==",
      "license": "MIT"
    },
    "node_modules/argparse": {
      "version": "1.0.10",
      "resolved": "https://registry.npmjs.org/argparse/-/argparse-1.0.10.tgz",
      "integrity": "sha512-o5Roy6tNG4SL/FOkCAN6RzjiakZS25RLYFrcMttJqbdd8BWrnA+fGz57iN5Pb06pvBGvl5gQ0B48dJlslXvoTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "sprintf-js": "~1.0.2"
      }
    },
    "node_modules/asap": {
      "version": "2.0.6",
      "resolved": "https://registry.npmjs.org/asap/-/asap-2.0.6.tgz",
      "integrity": "sha512-BSHWgDSAiKs50o2Re8ppvp3seVHXSRM44cdSsT9FfNEUUZLOGWVCsiWaRPWM1Znn+mqZ1OfVZ3z3DWEzSp7hRA==",
      "license": "MIT"
    },
    "node_modules/await-lock": {
      "version": "2.2.2",
      "resolved": "https://registry.npmjs.org/await-lock/-/await-lock-2.2.2.tgz",
      "integrity": "sha512-aDczADvlvTGajTDjcjpJMqRkOF6Qdz3YbPZm/PyW6tKPkx2hlYBzxMhEywM/tU72HrVZjgl5VCdRuMlA7pZ8Gw==",
      "license": "MIT"
    },
    "node_modules/babel-jest": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/babel-jest/-/babel-jest-29.7.0.tgz",
      "integrity": "sha512-BrvGY3xZSwEcCzKvKsCi2GgHqDqsYkOP4/by5xCgIwGXQxIEh+8ew3gmrE1y7XRR6LHZIj6yLYnUi/mm2KXKBg==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/transform": "^29.7.0",
        "@types/babel__core": "^7.1.14",
        "babel-plugin-istanbul": "^6.1.1",
        "babel-preset-jest": "^29.6.3",
        "chalk": "^4.0.0",
        "graceful-fs": "^4.2.9",
        "slash": "^3.0.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.8.0"
      }
    },
    "node_modules/babel-plugin-istanbul": {
      "version": "6.1.1",
      "resolved": "https://registry.npmjs.org/babel-plugin-istanbul/-/babel-plugin-istanbul-6.1.1.tgz",
      "integrity": "sha512-Y1IQok9821cC9onCx5otgFfRm7Lm+I+wwxOx738M/WLPZ9Q42m4IG5W0FNX8WLL2gYMZo3JkuXIH2DOpWM+qwA==",
      "dev": true,
      "license": "BSD-3-Clause",
      "peer": true,
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.0.0",
        "@istanbuljs/load-nyc-config": "^1.0.0",
        "@istanbuljs/schema": "^0.1.2",
        "istanbul-lib-instrument": "^5.0.4",
        "test-exclude": "^6.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/babel-plugin-jest-hoist": {
      "version": "29.6.3",
      "resolved": "https://registry.npmjs.org/babel-plugin-jest-hoist/-/babel-plugin-jest-hoist-29.6.3.tgz",
      "integrity": "sha512-ESAc/RJvGTFEzRwOTT4+lNDk/GNHMkKbNzsvT0qKRfDyyYTskxB5rnU2njIDYVxXCBHHEI1c0YwHob3WaYujOg==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/template": "^7.3.3",
        "@babel/types": "^7.3.3",
        "@types/babel__core": "^7.1.14",
        "@types/babel__traverse": "^7.0.6"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/babel-plugin-polyfill-corejs2": {
      "version": "0.4.17",
      "resolved": "https://registry.npmjs.org/babel-plugin-polyfill-corejs2/-/babel-plugin-polyfill-corejs2-0.4.17.tgz",
      "integrity": "sha512-aTyf30K/rqAsNwN76zYrdtx8obu0E4KoUME29B1xj+B3WxgvWkp943vYQ+z8Mv3lw9xHXMHpvSPOBxzAkIa94w==",
      "license": "MIT",
      "dependencies": {
        "@babel/compat-data": "^7.28.6",
        "@babel/helper-define-polyfill-provider": "^0.6.8",
        "semver": "^6.3.1"
      },
      "peerDependencies": {
        "@babel/core": "^7.4.0 || ^8.0.0-0 <8.0.0"
      }
    },
    "node_modules/babel-plugin-polyfill-corejs3": {
      "version": "0.13.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-polyfill-corejs3/-/babel-plugin-polyfill-corejs3-0.13.0.tgz",
      "integrity": "sha512-U+GNwMdSFgzVmfhNm8GJUX88AadB3uo9KpJqS3FaqNIPKgySuvMb+bHPsOmmuWyIcuqZj/pzt1RUIUZns4y2+A==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-define-polyfill-provider": "^0.6.5",
        "core-js-compat": "^3.43.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.4.0 || ^8.0.0-0 <8.0.0"
      }
    },
    "node_modules/babel-plugin-polyfill-regenerator": {
      "version": "0.6.8",
      "resolved": "https://registry.npmjs.org/babel-plugin-polyfill-regenerator/-/babel-plugin-polyfill-regenerator-0.6.8.tgz",
      "integrity": "sha512-M762rNHfSF1EV3SLtnCJXFoQbbIIz0OyRwnCmV0KPC7qosSfCO0QLTSuJX3ayAebubhE6oYBAYPrBA5ljowaZg==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-define-polyfill-provider": "^0.6.8"
      },
      "peerDependencies": {
        "@babel/core": "^7.4.0 || ^8.0.0-0 <8.0.0"
      }
    },
    "node_modules/babel-plugin-react-compiler": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-react-compiler/-/babel-plugin-react-compiler-1.0.0.tgz",
      "integrity": "sha512-Ixm8tFfoKKIPYdCCKYTsqv+Fd4IJ0DQqMyEimo+pxUOMUR9cVPlwTrFt9Avu+3cb6Zp3mAzl+t1MrG2fxxKsxw==",
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.26.0"
      }
    },
    "node_modules/babel-plugin-react-native-web": {
      "version": "0.21.4",
      "resolved": "https://registry.npmjs.org/babel-plugin-react-native-web/-/babel-plugin-react-native-web-0.21.4.tgz",
      "integrity": "sha512-FSclsDTGi5EcvpbW3TM7s8GLWwQqo5wI9zQqJr2m0IoJRenSkp1+bVvdeZXTNznI5Ms9Bry7DLBR+C5Shb9gtw==",
      "license": "MIT"
    },
    "node_modules/babel-plugin-transform-flow-enums": {
      "version": "0.0.2",
      "resolved": "https://registry.npmjs.org/babel-plugin-transform-flow-enums/-/babel-plugin-transform-flow-enums-0.0.2.tgz",
      "integrity": "sha512-g4aaCrDDOsWjbm0PUUeVnkcVd6AKJsVc/MbnPhEotEpkeJQP6b8nzewohQi7+QS8UyPehOhGWn0nOwjvWpmMvQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/plugin-syntax-flow": "^7.12.1"
      }
    },
    "node_modules/babel-preset-current-node-syntax": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/babel-preset-current-node-syntax/-/babel-preset-current-node-syntax-1.2.0.tgz",
      "integrity": "sha512-E/VlAEzRrsLEb2+dv8yp3bo4scof3l9nR4lrld+Iy5NyVqgVYUJnDAmunkhPMisRI32Qc4iRiz425d8vM++2fg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/plugin-syntax-async-generators": "^7.8.4",
        "@babel/plugin-syntax-bigint": "^7.8.3",
        "@babel/plugin-syntax-class-properties": "^7.12.13",
        "@babel/plugin-syntax-class-static-block": "^7.14.5",
        "@babel/plugin-syntax-import-attributes": "^7.24.7",
        "@babel/plugin-syntax-import-meta": "^7.10.4",
        "@babel/plugin-syntax-json-strings": "^7.8.3",
        "@babel/plugin-syntax-logical-assignment-operators": "^7.10.4",
        "@babel/plugin-syntax-nullish-coalescing-operator": "^7.8.3",
        "@babel/plugin-syntax-numeric-separator": "^7.10.4",
        "@babel/plugin-syntax-object-rest-spread": "^7.8.3",
        "@babel/plugin-syntax-optional-catch-binding": "^7.8.3",
        "@babel/plugin-syntax-optional-chaining": "^7.8.3",
        "@babel/plugin-syntax-private-property-in-object": "^7.14.5",
        "@babel/plugin-syntax-top-level-await": "^7.14.5"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0 || ^8.0.0-0"
      }
    },
    "node_modules/babel-preset-expo": {
      "version": "58.0.31",
      "resolved": "https://registry.npmjs.org/babel-preset-expo/-/babel-preset-expo-58.0.31.tgz",
      "integrity": "sha512-4xcK1Byef61xORm1dpEWQeK4OyVUEO5eu56Rl2BfZe/lE5R2D7GSQCpH6J5icWvdfWP0o19Yrs3Mg9qmTjjtJg==",
      "license": "MIT",
      "dependencies": {
        "@babel/generator": "^7.20.5",
        "@babel/helper-module-imports": "^7.25.9",
        "@babel/plugin-proposal-decorators": "^7.12.9",
        "@babel/plugin-proposal-export-default-from": "^7.24.7",
        "@babel/plugin-syntax-dynamic-import": "^7.8.3",
        "@babel/plugin-syntax-export-default-from": "^7.24.7",
        "@babel/plugin-syntax-nullish-coalescing-operator": "^7.8.3",
        "@babel/plugin-syntax-optional-chaining": "^7.8.3",
        "@babel/plugin-transform-async-generator-functions": "^7.25.4",
        "@babel/plugin-transform-async-to-generator": "^7.24.7",
        "@babel/plugin-transform-block-scoping": "^7.25.0",
        "@babel/plugin-transform-class-properties": "^7.25.4",
        "@babel/plugin-transform-class-static-block": "^7.27.1",
        "@babel/plugin-transform-classes": "^7.25.4",
        "@babel/plugin-transform-destructuring": "^7.24.8",
        "@babel/plugin-transform-export-namespace-from": "^7.25.9",
        "@babel/plugin-transform-flow-strip-types": "^7.25.2",
        "@babel/plugin-transform-for-of": "^7.24.7",
        "@babel/plugin-transform-logical-assignment-operators": "^7.24.7",
        "@babel/plugin-transform-modules-commonjs": "^7.24.8",
        "@babel/plugin-transform-named-capturing-groups-regex": "^7.24.7",
        "@babel/plugin-transform-nullish-coalescing-operator": "^7.24.7",
        "@babel/plugin-transform-object-rest-spread": "^7.24.7",
        "@babel/plugin-transform-optional-catch-binding": "^7.24.7",
        "@babel/plugin-transform-optional-chaining": "^7.24.8",
        "@babel/plugin-transform-parameters": "^7.24.7",
        "@babel/plugin-transform-private-methods": "^7.24.7",
        "@babel/plugin-transform-private-property-in-object": "^7.24.7",
        "@babel/plugin-transform-react-display-name": "^7.24.7",
        "@babel/plugin-transform-react-jsx": "^7.28.6",
        "@babel/plugin-transform-react-jsx-development": "^7.27.1",
        "@babel/plugin-transform-react-pure-annotations": "^7.27.1",
        "@babel/plugin-transform-runtime": "^7.24.7",
        "@babel/plugin-transform-typescript": "^7.25.2",
        "@babel/plugin-transform-unicode-regex": "^7.24.7",
        "@babel/preset-typescript": "^7.23.0",
        "@react-native/babel-plugin-codegen": "0.88.2",
        "babel-plugin-react-compiler": "^1.0.0",
        "babel-plugin-react-native-web": "~0.21.4",
        "babel-plugin-transform-flow-enums": "^0.0.2",
        "debug": "^4.3.4",
        "flow-parser": "^0.340.0"
      },
      "peerDependencies": {
        "@babel/runtime": "^7.20.0",
        "expo": "*",
        "expo-widgets": "^58.0.34",
        "react-refresh": ">=0.14.0 <1.0.0"
      },
      "peerDependenciesMeta": {
        "@babel/runtime": {
          "optional": true
        },
        "expo": {
          "optional": true
        },
        "expo-widgets": {
          "optional": true
        }
      }
    },
    "node_modules/babel-preset-expo/node_modules/flow-estree": {
      "version": "0.340.0",
      "resolved": "https://registry.npmjs.org/flow-estree/-/flow-estree-0.340.0.tgz",
      "integrity": "sha512-LpYdzPWHsfDAc5nNmVrUPLo8UedFkJqogIxNyVO19tG7qBhvNwjs+Oo4TfWB+2Qa4arFevu3vdbxR5tfWps53g==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/babel-preset-expo/node_modules/flow-parser": {
      "version": "0.340.0",
      "resolved": "https://registry.npmjs.org/flow-parser/-/flow-parser-0.340.0.tgz",
      "integrity": "sha512-zB1DgZcBVes/hHj/upWKLhukHAIkj+6g2o0yVnxCxS1Wyi/YLX513w8XpFLJ7/LUrbSE7CIHJAEZ94smHujt9Q==",
      "license": "MIT",
      "dependencies": {
        "flow-estree": "0.340.0"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/babel-preset-jest": {
      "version": "29.6.3",
      "resolved": "https://registry.npmjs.org/babel-preset-jest/-/babel-preset-jest-29.6.3.tgz",
      "integrity": "sha512-0B3bhxR6snWXJZtR/RliHTDPRgn1sNHOR0yVtq/IiQFyuOVjFS+wuio/R4gSNkyYmKmJB4wGZv2NZanmKmTnNA==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "babel-plugin-jest-hoist": "^29.6.3",
        "babel-preset-current-node-syntax": "^1.0.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/badgin": {
      "version": "1.2.3",
      "resolved": "https://registry.npmjs.org/badgin/-/badgin-1.2.3.tgz",
      "integrity": "sha512-NQGA7LcfCpSzIbGRbkgjgdWkjy7HI+Th5VLxTJfW5EeaAf3fnS+xWQaQOCYiny+q6QSvxqoSO04vCx+4u++EJw==",
      "license": "MIT"
    },
    "node_modules/balanced-match": {
      "version": "4.0.4",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-4.0.4.tgz",
      "integrity": "sha512-BLrgEcRTwX2o6gGxGOCNyMvGSp35YofuYzw9h1IMTRmKqttAZZVU67bdb9Pr2vUHA8+j3i2tJfjO6C6+4myGTA==",
      "license": "MIT",
      "engines": {
        "node": "18 || 20 || >=22"
      }
    },
    "node_modules/base64-js": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/base64-js/-/base64-js-1.5.1.tgz",
      "integrity": "sha512-AKpaYlHn8t4SVbOHCy+b5+KKgvR4vrsD8vbvrbiQJps7fKDTkjkDry6ji0rUJjC0kzbNePLwzxq8iypo41qeWA==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/baseline-browser-mapping": {
      "version": "2.11.45",
      "resolved": "https://registry.npmjs.org/baseline-browser-mapping/-/baseline-browser-mapping-2.11.45.tgz",
      "integrity": "sha512-jGxu1T0sEMbUclTZUWjvzFS07g157xXDJsNtift5Tj/j1anqGYRDV9YriaNBWImKyzOMvKS4VLP7azfl4D4gWQ==",
      "license": "Apache-2.0",
      "bin": {
        "baseline-browser-mapping": "dist/cli.cjs"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/big-integer": {
      "version": "1.6.52",
      "resolved": "https://registry.npmjs.org/big-integer/-/big-integer-1.6.52.tgz",
      "integrity": "sha512-QxD8cf2eVqJOOz63z6JIN9BzvVs/dlySa5HGSBH5xtR8dPteIRQnBxxKqkNTiT6jbDTF6jAfrd4oMcND9RGbQg==",
      "license": "Unlicense",
      "engines": {
        "node": ">=0.6"
      }
    },
    "node_modules/boolbase": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/boolbase/-/boolbase-1.0.0.tgz",
      "integrity": "sha512-JZOSA7Mo9sNGB8+UjSgzdLtokWAky1zbztM3WRLCbZ70/3cTANmQmOdR7y2g+J0e2WXywy1yS468tY+IruqEww==",
      "license": "ISC"
    },
    "node_modules/bplist-creator": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/bplist-creator/-/bplist-creator-0.1.0.tgz",
      "integrity": "sha512-sXaHZicyEEmY86WyueLTQesbeoH/mquvarJaQNbjuOQO+7gbFcDEWqKmcWA4cOTLzFlfgvkiVxolk1k5bBIpmg==",
      "license": "MIT",
      "dependencies": {
        "stream-buffers": "2.2.x"
      }
    },
    "node_modules/bplist-parser": {
      "version": "0.3.1",
      "resolved": "https://registry.npmjs.org/bplist-parser/-/bplist-parser-0.3.1.tgz",
      "integrity": "sha512-PyJxiNtA5T2PlLIeBot4lbp7rj4OadzjnMZD/G5zuBNt8ei/yCU7+wW0h2bag9vr8c+/WuRWmSxbqAl9hL1rBA==",
      "license": "MIT",
      "dependencies": {
        "big-integer": "1.6.x"
      },
      "engines": {
        "node": ">= 5.10.0"
      }
    },
    "node_modules/brace-expansion": {
      "version": "5.1.6",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-5.1.6.tgz",
      "integrity": "sha512-5lEFQ+l0ycwynRkc7f9Cny32Pe2tmBvE2G7qtlXR+bFo270j9N0v5pUDuJQDzbzFPwVjEEijs70FMeAnv4bsSw==",
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^4.0.2"
      },
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/braces": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/braces/-/braces-3.0.3.tgz",
      "integrity": "sha512-yQbXgO/OSZVD2IsiLlro+7Hf6Q18EJrKSEsdoMzKePKXct3gvD8oLcOQdIzGupr5Fj+EDe8gO/lxc1BzfMpxvA==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "fill-range": "^7.1.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/browserslist": {
      "version": "4.29.6",
      "resolved": "https://registry.npmjs.org/browserslist/-/browserslist-4.29.6.tgz",
      "integrity": "sha512-CmVVIQ3RVc5HxYEc9X84GvxK/C8C1wH8TlKAiO7uTxF8PDwt7r8t9Qk3J9NkMOVzX5O/HbLv3yzxZg9HPrnI9w==",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "baseline-browser-mapping": "^2.11.37",
        "caniuse-lite": "^1.0.30001826",
        "electron-to-chromium": "^1.5.486",
        "node-releases": "^2.0.64",
        "update-browserslist-db": "^1.4.0"
      },
      "bin": {
        "browserslist": "cli.js"
      },
      "engines": {
        "node": "^6 || ^7 || ^8 || ^9 || ^10 || ^11 || ^12 || >=13.7"
      }
    },
    "node_modules/bser": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/bser/-/bser-2.1.2.tgz",
      "integrity": "sha512-V2o8YS2EhrKMO9AumnkK0ynynfFlsajpYupwq7S46H5mhcanwxDkNTw3K67wPIcKTH1ffkA4vhMOtAc7gRmPZw==",
      "license": "MIT",
      "dependencies": {
        "node-int64": "^0.4.0"
      }
    },
    "node_modules/buffer-from": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/buffer-from/-/buffer-from-1.1.2.tgz",
      "integrity": "sha512-E+XQCRwSbaaiChtv6k6Dwgc+bx+Bs6vuKJHHl5kox/BaKbhiXzqQOwK4cO22yElGp2OCmjwVhT3HmxgyPGnJfQ==",
      "license": "MIT"
    },
    "node_modules/bytes": {
      "version": "3.1.2",
      "resolved": "https://registry.npmjs.org/bytes/-/bytes-3.1.2.tgz",
      "integrity": "sha512-/Nf7TyzTx6S3yRJObOAV7956r8cr2+Oj8AC5dt8wSP3BQAoeX58NoHyCU8P8zGkNXStjTSi6fzO6F0pBdcYbEg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/callsites": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/callsites/-/callsites-3.1.0.tgz",
      "integrity": "sha512-P8BjAsXvZS+VIDUI11hHCQEv74YT67YUi5JJFNWIqL235sBmjX4+qx9Muvls5ivyNENctx46xQLQ3aTuE7ssaQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/camelcase": {
      "version": "5.3.1",
      "resolved": "https://registry.npmjs.org/camelcase/-/camelcase-5.3.1.tgz",
      "integrity": "sha512-L28STB170nwWS63UjtlEOE3dldQApaJXZkOI1uMFfzf3rRuPegHaHesyee+YxQ+W6SvRDQV6UrdOdRiR153wJg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/caniuse-lite": {
      "version": "1.0.30001835",
      "resolved": "https://registry.npmjs.org/caniuse-lite/-/caniuse-lite-1.0.30001835.tgz",
      "integrity": "sha512-IG9v1v4TDMba/t3JZ1D1z1N+t2WIkFg3OnHbYwKR0tgbFbDK86BjYKUF1tPV4AzSESzvrSEDCPHvNs6oL5oyww==",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/caniuse-lite"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "CC-BY-4.0"
    },
    "node_modules/chalk": {
      "version": "4.1.2",
      "resolved": "https://registry.npmjs.org/chalk/-/chalk-4.1.2.tgz",
      "integrity": "sha512-oKnbhFyRIXpUuez8iBMmyEa4nbj4IOQyuhc/wy9kY7/WVPcwIO9VA668Pu8RkO7+0G76SLROeyw9CpQ061i4mA==",
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.1.0",
        "supports-color": "^7.1.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/chalk?sponsor=1"
      }
    },
    "node_modules/char-regex": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/char-regex/-/char-regex-1.0.2.tgz",
      "integrity": "sha512-kWWXztvZ5SBQV+eRgKFeh8q5sLuZY2+8WUIzlxWVTg+oGwY14qylx1KbKzHd8P6ZYkAg0xyIDU9JMHhyJMZ1jw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/ci-info": {
      "version": "3.9.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-3.9.0.tgz",
      "integrity": "sha512-NIxF55hv4nSqQswkAeiOi1r83xy8JldOFDTWiug55KBu9Jnblncd2U6ViHmYgHf01TPZS77NJBhBMKdWj9HQMQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/cjs-module-lexer": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/cjs-module-lexer/-/cjs-module-lexer-2.3.0.tgz",
      "integrity": "sha512-lmNyBzi6iYiqyrExTctfmjd8tInx+dHu9PBomTfH5RXS53c27JMFJgzNv5TyAnm3PgGf+MLy0+Ws41/HlVxdKQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/cli-cursor": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/cli-cursor/-/cli-cursor-2.1.0.tgz",
      "integrity": "sha512-8lgKz8LmCRYZZQDpRyT2m5rKJ08TnU4tR9FFFW2rxpxR1FzWi4PQ/NfyODchAatHaUgnSPVcx/R5w6NuTBzFiw==",
      "license": "MIT",
      "dependencies": {
        "restore-cursor": "^2.0.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/cli-spinners": {
      "version": "2.9.2",
      "resolved": "https://registry.npmjs.org/cli-spinners/-/cli-spinners-2.9.2.tgz",
      "integrity": "sha512-ywqV+5MmyL4E7ybXgKys4DugZbX0FC6LnwrhjuykIjnK9k8OQacQ7axGKnjDXWNhns0xot3bZI5h55H8yo9cJg==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/cliui": {
      "version": "8.0.1",
      "resolved": "https://registry.npmjs.org/cliui/-/cliui-8.0.1.tgz",
      "integrity": "sha512-BSeNnyus75C4//NQ9gQt1/csTXyo/8Sb+afLAkzAptFuMsod9HFokGNudZpi/oQV73hnVK+sR+5PVRMd+Dr7YQ==",
      "license": "ISC",
      "dependencies": {
        "string-width": "^4.2.0",
        "strip-ansi": "^6.0.1",
        "wrap-ansi": "^7.0.0"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/clone": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/clone/-/clone-1.0.4.tgz",
      "integrity": "sha512-JQHZ2QMW6l3aH/j6xCqQThY/9OH4D/9ls34cgkUBiEeocRTU04tHfKPBsUK1PqZCUQM7GiA0IIXJSuXHI64Kbg==",
      "license": "MIT",
      "engines": {
        "node": ">=0.8"
      }
    },
    "node_modules/co": {
      "version": "4.6.0",
      "resolved": "https://registry.npmjs.org/co/-/co-4.6.0.tgz",
      "integrity": "sha512-QVb0dM5HvG+uaxitm8wONl7jltx8dqhfU33DcqtOZcLSVIKSDDLDi7+0LbAKiyI8hD9u42m2YxXSkMGWThaecQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "iojs": ">= 1.0.0",
        "node": ">= 0.12.0"
      }
    },
    "node_modules/collect-v8-coverage": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/collect-v8-coverage/-/collect-v8-coverage-1.0.3.tgz",
      "integrity": "sha512-1L5aqIkwPfiodaMgQunkF1zRhNqifHBmtbbbxcr6yVxxBnliw4TDOW6NxpO8DJLgJ16OT+Y4ztZqP6p/FtXnAw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/color": {
      "version": "4.2.3",
      "resolved": "https://registry.npmjs.org/color/-/color-4.2.3.tgz",
      "integrity": "sha512-1rXeuUUiGGrykh+CeBdu5Ie7OJwinCgQY0bc7GCRxy5xVHy+moaqkpL/jqQq0MtQOeYcrqEz4abc5f0KtU7W4A==",
      "license": "MIT",
      "dependencies": {
        "color-convert": "^2.0.1",
        "color-string": "^1.9.0"
      },
      "engines": {
        "node": ">=12.5.0"
      }
    },
    "node_modules/color-convert": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/color-convert/-/color-convert-2.0.1.tgz",
      "integrity": "sha512-RRECPsj7iu/xb5oKYcsFHSppFNnsj/52OVTRKb4zP5onXwVF3zVmmToNcOfGC+CRDpfK/U584fMg38ZHCaElKQ==",
      "license": "MIT",
      "dependencies": {
        "color-name": "~1.1.4"
      },
      "engines": {
        "node": ">=7.0.0"
      }
    },
    "node_modules/color-name": {
      "version": "1.1.4",
      "resolved": "https://registry.npmjs.org/color-name/-/color-name-1.1.4.tgz",
      "integrity": "sha512-dOy+3AuW3a2wNbZHIuMZpTcgjGuLU/uBL/ubcZF9OXbDo8ff4O8yVp5Bf0efS8uEoYo5q4Fx7dY9OgQGXgAsQA==",
      "license": "MIT"
    },
    "node_modules/color-string": {
      "version": "1.9.1",
      "resolved": "https://registry.npmjs.org/color-string/-/color-string-1.9.1.tgz",
      "integrity": "sha512-shrVawQFojnZv6xM40anx4CkoDP+fZsw/ZerEMsW/pyzsRbElpsL/DBVW7q3ExxwusdNXI3lXpuhEZkzs8p5Eg==",
      "license": "MIT",
      "dependencies": {
        "color-name": "^1.0.0",
        "simple-swizzle": "^0.2.2"
      }
    },
    "node_modules/commander": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/commander/-/commander-7.2.0.tgz",
      "integrity": "sha512-QrWXB+ZQSVPmIWIhtEO9H+gwHaMGYiF5ChvoJ+K9ZGHG/sVsa6yiesAD1GC/x46sET00Xlwo1u49RVVVzvcSkw==",
      "license": "MIT",
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/compressible": {
      "version": "2.0.18",
      "resolved": "https://registry.npmjs.org/compressible/-/compressible-2.0.18.tgz",
      "integrity": "sha512-AF3r7P5dWxL8MxyITRMlORQNaOA2IkAFaTr4k7BUumjPtRpGDTZpl0Pb1XCO6JeDCBdp126Cgs9sMxqSjgYyRg==",
      "license": "MIT",
      "dependencies": {
        "mime-db": ">= 1.43.0 < 2"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/compression": {
      "version": "1.8.2",
      "resolved": "https://registry.npmjs.org/compression/-/compression-1.8.2.tgz",
      "integrity": "sha512-o8vI5RE5A6EVVOd9o41jKp41aJom+QTEO/Bx8MYNjexMo/Bv2WOjUfZr+aL0WnYSgymUy6zeguqLTsIhV0gMvQ==",
      "license": "MIT",
      "dependencies": {
        "bytes": "3.1.2",
        "compressible": "~2.0.18",
        "debug": "2.6.9",
        "destroy": "1.2.0",
        "negotiator": "~0.6.4",
        "on-headers": "~1.1.0",
        "safe-buffer": "5.2.1",
        "vary": "~1.1.2"
      },
      "engines": {
        "node": ">= 0.8.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/compression/node_modules/debug": {
      "version": "2.6.9",
      "resolved": "https://registry.npmjs.org/debug/-/debug-2.6.9.tgz",
      "integrity": "sha512-bC7ElrdJaJnPbAP+1EotYvqZsb3ecl5wi6Bfi6BJTUcNowp6cvspg0jXznRTKDjm/E7AdgFBVeAPVMNcKGsHMA==",
      "license": "MIT",
      "dependencies": {
        "ms": "2.0.0"
      }
    },
    "node_modules/compression/node_modules/ms": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.0.0.tgz",
      "integrity": "sha512-Tpp60P6IUJDTuOq/5Z8cdskzJujfwqfOTkrwIwj7IRISpnkJnT6SyJ4PCPnGMoFjC9ddhal5KVIYtAt97ix05A==",
      "license": "MIT"
    },
    "node_modules/compression/node_modules/negotiator": {
      "version": "0.6.5",
      "resolved": "https://registry.npmjs.org/negotiator/-/negotiator-0.6.5.tgz",
      "integrity": "sha512-vW9jHoEh5h9LhFq1ty5UHkTKj41A4KXFxNhGt9NjLgftg+90zM0JztED16gRa9p+b/8R36ACwBTomlsQVgXnFQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/concat-map": {
      "version": "0.0.1",
      "resolved": "https://registry.npmjs.org/concat-map/-/concat-map-0.0.1.tgz",
      "integrity": "sha512-/Srv4dswyQNBfohGpz9o6Yb3Gz3SrUDqBH5rTuhGR7ahtlbYKnVxw2bCFMRljaA7EXHaXZ8wsHdodFvbkhKmqg==",
      "dev": true,
      "license": "MIT",
      "peer": true
    },
    "node_modules/connect": {
      "version": "3.7.0",
      "resolved": "https://registry.npmjs.org/connect/-/connect-3.7.0.tgz",
      "integrity": "sha512-ZqRXc+tZukToSNmh5C2iWMSoV3X1YUcPbqEM4DkEG5tNQXrQUZCNVGGv3IuicnkMtPfGf3Xtp8WCXs295iQ1pQ==",
      "license": "MIT",
      "dependencies": {
        "debug": "2.6.9",
        "finalhandler": "1.1.2",
        "parseurl": "~1.3.3",
        "utils-merge": "1.0.1"
      },
      "engines": {
        "node": ">= 0.10.0"
      }
    },
    "node_modules/connect/node_modules/debug": {
      "version": "2.6.9",
      "resolved": "https://registry.npmjs.org/debug/-/debug-2.6.9.tgz",
      "integrity": "sha512-bC7ElrdJaJnPbAP+1EotYvqZsb3ecl5wi6Bfi6BJTUcNowp6cvspg0jXznRTKDjm/E7AdgFBVeAPVMNcKGsHMA==",
      "license": "MIT",
      "dependencies": {
        "ms": "2.0.0"
      }
    },
    "node_modules/connect/node_modules/ms": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.0.0.tgz",
      "integrity": "sha512-Tpp60P6IUJDTuOq/5Z8cdskzJujfwqfOTkrwIwj7IRISpnkJnT6SyJ4PCPnGMoFjC9ddhal5KVIYtAt97ix05A==",
      "license": "MIT"
    },
    "node_modules/content-type": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/content-type/-/content-type-2.1.0.tgz",
      "integrity": "sha512-mj7UPXE0jaqaOsukNZRUEfEi2AcL7C/vwmwcHV0O97eO1E1pxBZuyjlZrx5seTaNBg1U6+o35wpa35Qfcc+7ag==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/convert-source-map": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/convert-source-map/-/convert-source-map-2.0.0.tgz",
      "integrity": "sha512-Kvp459HrV2FEJ1CAsi1Ku+MY3kasH19TFykTz2xWmMeq6bk2NU3XXvfJ+Q61m0xktWwt+1HSYf3JZsTms3aRJg==",
      "license": "MIT"
    },
    "node_modules/core-js-compat": {
      "version": "3.51.0",
      "resolved": "https://registry.npmjs.org/core-js-compat/-/core-js-compat-3.51.0.tgz",
      "integrity": "sha512-52r6fkXgxv4GLMjmFcMWRx7X9bw071xTTdrDcdyPGRqU2oE+9pCG0bAOMifSBdLw0JRBZKEF0q3B55qPlLuE8g==",
      "license": "MIT",
      "dependencies": {
        "browserslist": "^4.29.3"
      },
      "engines": {
        "node": ">=6.4.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/core-js"
      }
    },
    "node_modules/cross-spawn": {
      "version": "7.1.2",
      "resolved": "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz",
      "integrity": "sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==",
      "license": "MIT",
      "dependencies": {
        "path-key": "^3.1.0",
        "shebang-command": "^2.0.0",
        "which": "^2.0.1"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/css-select": {
      "version": "5.2.2",
      "resolved": "https://registry.npmjs.org/css-select/-/css-select-5.2.2.tgz",
      "integrity": "sha512-TizTzUddG/xYLA3NXodFM0fSbNizXjOKhqiQQwvhlspadZokn1KDy0NZFS0wuEubIYAV5/c1/lAr0TaaFXEXzw==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "boolbase": "^1.0.0",
        "css-what": "^6.1.0",
        "domhandler": "^5.0.2",
        "domutils": "^3.0.1",
        "nth-check": "^2.0.1"
      },
      "funding": {
        "url": "https://github.com/sponsors/fb55"
      }
    },
    "node_modules/css-tree": {
      "version": "1.1.3",
      "resolved": "https://registry.npmjs.org/css-tree/-/css-tree-1.1.3.tgz",
      "integrity": "sha512-tRpdppF7TRazZrjJ6v3stzv93qxRcSsFmW6cX0Zm2NVKpxE1WV1HblnghVv9TreireHkqI/VDEsfolRF1p6y7Q==",
      "license": "MIT",
      "dependencies": {
        "mdn-data": "2.0.14",
        "source-map": "^0.6.1"
      },
      "engines": {
        "node": ">=8.0.0"
      }
    },
    "node_modules/css-what": {
      "version": "6.2.2",
      "resolved": "https://registry.npmjs.org/css-what/-/css-what-6.2.2.tgz",
      "integrity": "sha512-u/O3vwbptzhMs3L1fQE82ZSLHQQfto5gyZzwteVIEyeaY5Fc7R4dapF/BvRoSYFeqfBk4m0V1Vafq5Pjv25wvA==",
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">= 6"
      },
      "funding": {
        "url": "https://github.com/sponsors/fb55"
      }
    },
    "node_modules/cssstyle": {
      "version": "4.6.0",
      "resolved": "https://registry.npmjs.org/cssstyle/-/cssstyle-4.6.0.tgz",
      "integrity": "sha512-2z+rWdzbbSZv6/rhtvzvqeZQHrBaqgogqt85sqFNbabZOuFbCVFb8kPeEtZjiKkbrm395irpNKiYeFeLiQnFPg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@asamuzakjp/css-color": "^3.2.0",
        "rrweb-cssom": "^0.8.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/csstype": {
      "version": "3.2.4",
      "resolved": "https://registry.npmjs.org/csstype/-/csstype-3.2.4.tgz",
      "integrity": "sha512-PoKaoPzQapnEoqUSnHx1u6W6ku8CVEgKsnpmmzU3m1nwkidpPBQ8V/Zq2+bWNrsOKoKLwTGdbx6xF7BXP1zLVQ==",
      "license": "MIT"
    },
    "node_modules/data-urls": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/data-urls/-/data-urls-5.0.0.tgz",
      "integrity": "sha512-ZYP5VBHshaDAiVZxjbRVcFJpc+4xGgT0bK3vzy1HLN8jTO975HEbuYzZJcHoQEY5K1a0z8YayJkyVETa08eNTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "whatwg-mimetype": "^4.0.0",
        "whatwg-url": "^14.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/date-fns": {
      "version": "4.4.0",
      "resolved": "https://registry.npmjs.org/date-fns/-/date-fns-4.4.0.tgz",
      "integrity": "sha512-+1UMbeh68lH1SegH83CGWwpb6OHHbpSgr3+s5Eww5M4CAgswBpoWS0AjTOfEJ33HiYKz1hdj/KTFprzXHmq/6w==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/kossnocorp"
      }
    },
    "node_modules/debug": {
      "version": "4.4.3",
      "resolved": "https://registry.npmjs.org/debug/-/debug-4.4.3.tgz",
      "integrity": "sha512-RGwwWnwQvkVfavKVt22FGLw+xYSdzARwm0ru6DhTVA3umU5hZc28V3kO4stgYryrTlLpuvgI9GiijltAjNbcqA==",
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.3"
      },
      "engines": {
        "node": ">=6.0"
      },
      "peerDependenciesMeta": {
        "supports-color": {
          "optional": true
        }
      }
    },
    "node_modules/decimal.js": {
      "version": "10.6.0",
      "resolved": "https://registry.npmjs.org/decimal.js/-/decimal.js-10.6.0.tgz",
      "integrity": "sha512-YpgQiITW3JXGntzdUmyUR1V812Hn8T1YVXhCu+wO3OpS4eU9l4YdD3qjyiKdV6mvV29zapkMeD390UVEf2lkUg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/dedent": {
      "version": "1.7.2",
      "resolved": "https://registry.npmjs.org/dedent/-/dedent-1.7.2.tgz",
      "integrity": "sha512-WzMx3mW98SN+zn3hgemf4OzdmyNhhhKz5Ay0pUfQiMQ3e1g+xmTJWp/pKdwKVXhdSkAEGIIzqeuWrL3mV/AXbA==",
      "dev": true,
      "license": "MIT",
      "peerDependencies": {
        "babel-plugin-macros": "^3.1.0"
      },
      "peerDependenciesMeta": {
        "babel-plugin-macros": {
          "optional": true
        }
      }
    },
    "node_modules/deepmerge": {
      "version": "4.3.1",
      "resolved": "https://registry.npmjs.org/deepmerge/-/deepmerge-4.3.1.tgz",
      "integrity": "sha512-3sUqbMEc77XqpdNO7FRyRog+eW3ph+GYCbj+rK+uYyRMuwsVy0rMiVtPn+QJlKFvWP/1PYpapqYn0Me2knFn+A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/defaults": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/defaults/-/defaults-1.0.4.tgz",
      "integrity": "sha512-eFuaLoy/Rxalv2kr+lqMlUnrDWV+3j4pljOIJgLIhI058IQfWJ7vXhyEIHu+HtC738klGALYxOKDO0bQP3tg8A==",
      "license": "MIT",
      "dependencies": {
        "clone": "^1.0.2"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/define-lazy-prop": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/define-lazy-prop/-/define-lazy-prop-2.0.0.tgz",
      "integrity": "sha512-Ds09qNh8yw3khSjiJjiUInaGX9xlqZDY7JVryGxdxV7NPeuqQfplOpQ66yJFZut3jLa5zOwkXw1g9EI2uKh4Og==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/depd": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/depd/-/depd-2.0.0.tgz",
      "integrity": "sha512-g7nH6P6dyDioJogAAGprGpCtVImJhpPk/roCzdb3fIh61/s/nPsfR6onyMwkCAR/OlC3yBC0lESvUoQEAssIrw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/destroy": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/destroy/-/destroy-1.2.0.tgz",
      "integrity": "sha512-2sJGJTaXIIaR1w4iJSNoN0hnMY7Gpc/n8D4qSCJw8QqFWXf7cuAgnEHxBpweaVcPevC2l3KpjYCx3NypQQgaJg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8",
        "npm": "1.2.8000 || >= 1.4.16"
      }
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz",
      "integrity": "sha512-Btj2BOOO83o3WyH59e8MgXsxEQVcarkUOpEYrubB0urwnN10yQ364rsiByU11nZlqWYZm05i/of7io4mzihBtQ==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/detect-newline": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/detect-newline/-/detect-newline-3.1.0.tgz",
      "integrity": "sha512-TLz+x/vEXm/Y7P7wn1EJFNLxYpUD4TgMosxY6fAVJUnJMbupHBOncxyWUG9OpTaH9EBD7uFI5LfEgmMOc54DsA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/dnssd-advertise": {
      "version": "1.1.6",
      "resolved": "https://registry.npmjs.org/dnssd-advertise/-/dnssd-advertise-1.1.6.tgz",
      "integrity": "sha512-Ndrrf6BMPalkQPd/zubL+4YghH2J9NspapQ09uDXwYbvOPkP0oaqf5CkcwJ0b50kS2O3ul6yVu+jz+RY62Cejg==",
      "license": "MIT"
    },
    "node_modules/dom-serializer": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/dom-serializer/-/dom-serializer-2.0.0.tgz",
      "integrity": "sha512-wIkAryiqt/nV5EQKqQpo3SToSOV9J0DnbJqwK7Wv/Trc92zIAYZ4FlMu+JPFW1DfGFt81ZTCGgDEabffXeLyJg==",
      "license": "MIT",
      "dependencies": {
        "domelementtype": "^2.3.0",
        "domhandler": "^5.0.2",
        "entities": "^4.2.0"
      },
      "funding": {
        "url": "https://github.com/cheeriojs/dom-serializer?sponsor=1"
      }
    },
    "node_modules/dom-serializer/node_modules/entities": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/entities/-/entities-4.5.0.tgz",
      "integrity": "sha512-V0hjH4dGPh9Ao5p0MoRY6BVqtwCjhz6vI5LT8AJ55H+4g9/4vbHx1I54fS0XuclLhDHArPQCiMjDxjaL8fPxhw==",
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=0.12"
      },
      "funding": {
        "url": "https://github.com/fb55/entities?sponsor=1"
      }
    },
    "node_modules/domelementtype": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/domelementtype/-/domelementtype-2.3.0.tgz",
      "integrity": "sha512-OLETBj6w0OsagBwdXnPdN0cnMfF9opN69co+7ZrbfPGrdpPVNBUj02spi6B1N7wChLQiPn4CSH/zJvXw56gmHw==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/fb55"
        }
      ],
      "license": "BSD-2-Clause"
    },
    "node_modules/domhandler": {
      "version": "5.0.3",
      "resolved": "https://registry.npmjs.org/domhandler/-/domhandler-5.0.3.tgz",
      "integrity": "sha512-cgwlv/1iFQiFnU96XXgROh8xTeetsnJiDsTc7TYCLFd9+/WNkIqPTxiM/8pSd8VIrhXGTf1Ny1q1hquVqDJB5w==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "domelementtype": "^2.3.0"
      },
      "engines": {
        "node": ">= 4"
      },
      "funding": {
        "url": "https://github.com/fb55/domhandler?sponsor=1"
      }
    },
    "node_modules/domutils": {
      "version": "3.2.2",
      "resolved": "https://registry.npmjs.org/domutils/-/domutils-3.2.2.tgz",
      "integrity": "sha512-6kZKyUajlDuqlHKVX1w7gyslj9MPIXzIFiz/rGu35uC1wMi+kMhQwGhl4lt9unC9Vb9INnY9Z3/ZA3+FhASLaw==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "dom-serializer": "^2.0.0",
        "domelementtype": "^2.3.0",
        "domhandler": "^5.0.3"
      },
      "funding": {
        "url": "https://github.com/fb55/domutils?sponsor=1"
      }
    },
    "node_modules/eastasianwidth": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/eastasianwidth/-/eastasianwidth-0.2.0.tgz",
      "integrity": "sha512-I88TYZWc9XiYHRQ4/3c5rjjfgkjhLyW2luGIheGERbNQ6OY7yTybanSpDXZa8y7VUP9YmDcYa+eyq4ca7iLqWA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/ee-first": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/ee-first/-/ee-first-1.1.1.tgz",
      "integrity": "sha512-WMwm9LhRUo+WUaRN+vRuETqG89IgZphVSNkdFgeb6sS/E4OrDIN7t48CAewSHXc6C8lefD8KKfr5vY61brQlow==",
      "license": "MIT"
    },
    "node_modules/electron-to-chromium": {
      "version": "1.5.513",
      "resolved": "https://registry.npmjs.org/electron-to-chromium/-/electron-to-chromium-1.5.513.tgz",
      "integrity": "sha512-JVZ/CPo464h3W7kSoNzxEa4ddkBcHN+7g7Fb0TggXL/pWBDrAVqs01AH3eYrvUIsRxARl05Y2C42QYVVqFgYvA==",
      "license": "ISC"
    },
    "node_modules/emittery": {
      "version": "0.13.1",
      "resolved": "https://registry.npmjs.org/emittery/-/emittery-0.13.1.tgz",
      "integrity": "sha512-DeWwawk6r5yR9jFgnDKYt4sLS0LmHJJi3ZOnb5/JdbYwj3nW+FxQnHIjhBKz8YLC7oRNPVM9NQ47I3CVx34eqQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sindresorhus/emittery?sponsor=1"
      }
    },
    "node_modules/emoji-regex": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/emoji-regex/-/emoji-regex-8.0.0.tgz",
      "integrity": "sha512-MSjYzcWNOA0ewAHpz0MxpYFvwg6yjy1NG3xteoqz644VCo/RPgnr1/GGt+ic3iJTzQ8Eu3TdM14SawnVUmGE6A==",
      "license": "MIT"
    },
    "node_modules/encodeurl": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/encodeurl/-/encodeurl-1.0.4.tgz",
      "integrity": "sha512-ImAQpWtQZKdkUxvj9CMNzB8M4IGg0DkRTZzmOHqgVFrf71JDmUacbt+iKljfIpD2yHcxI+HR76d8bwvdvtSvGA==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/entities": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/entities/-/entities-6.0.1.tgz",
      "integrity": "sha512-aN97NXWF6AWBTahfVOIrB/NShkzi5H7F9r1s9mD3cDj4Ko5f2qhhVoYMibXF7GlLveb/D2ioWay8lxI97Ven3g==",
      "dev": true,
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=0.12"
      },
      "funding": {
        "url": "https://github.com/fb55/entities?sponsor=1"
      }
    },
    "node_modules/environment": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/environment/-/environment-1.1.0.tgz",
      "integrity": "sha512-xUtoPkMggbz0MPyPiIWr1Kp4aeWJjDZ6SMvURhimjdZgsRuDplF5/s9hcgGhyXMhs+6vpnuoiZ2kFiu3FMnS8Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/error-ex": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/error-ex/-/error-ex-1.3.4.tgz",
      "integrity": "sha512-sqQamAnR14VgCr1A618A3sGrygcpK+HEbenA/HiEAkkUwcZIIB/tgWqHFxWgOyDh4nB4JCRimh79dR5Ywc9MDQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-arrayish": "^0.2.1"
      }
    },
    "node_modules/error-stack-parser": {
      "version": "2.1.4",
      "resolved": "https://registry.npmjs.org/error-stack-parser/-/error-stack-parser-2.1.4.tgz",
      "integrity": "sha512-Sk5V6wVazPhq5MhpO+AUxJn5x7XSXGl1R93Vn7i+zS15KDVxQijejNCrz8340/2bgLBjR9GtEG8ZVKONDjcqGQ==",
      "license": "MIT",
      "dependencies": {
        "stackframe": "^1.3.4"
      }
    },
    "node_modules/es-errors": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz",
      "integrity": "sha512-Zf5H2Kxt2xjTvbJvP2ZWLEICxA6j+hAmMzIlypy4xcBg1vKVnx89Wy0GbS+kf5cwCVFFzdCFh2XSCFNULS6csw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-module-lexer": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/es-module-lexer/-/es-module-lexer-2.3.2.tgz",
      "integrity": "sha512-poHGpORABojJJucnV9KbOavETW8lBVnphkW77ER5/BQ5Fz7oXSoCNek7IH3vR5nRjdsEz926ibFYX8KtLQmdyw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/escalade": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/escalade/-/escalade-3.2.0.tgz",
      "integrity": "sha512-WUj2qlxaQtO4g6Pq5c29GTcWGDyd8itL8zTlipgECz3JesAiiOKotd8JU6otB3PACgG6xkJUyVhboMS+bje/jA==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/escape-html": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/escape-html/-/escape-html-1.0.3.tgz",
      "integrity": "sha512-NiSupZ4OeuGwr68lGIeym/ksIZMJodUGOSCZ/FSnTxcrekbvqrgdUxlJOMpijaKZVjAJrWrGs/6Jy8OMuyj9ow==",
      "license": "MIT"
    },
    "node_modules/escape-string-regexp": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/escape-string-regexp/-/escape-string-regexp-4.0.0.tgz",
      "integrity": "sha512-TtpcNJ3XAzx3Gq8sWRzJaVajRs0uVxA2YAkdb1jm2YkPz4G6egUFAyA3n5vtEIZefPk5Wa4UXbKuS5fKkJWdgA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/esprima": {
      "version": "4.0.1",
      "resolved": "https://registry.npmjs.org/esprima/-/esprima-4.0.1.tgz",
      "integrity": "sha512-eGuFFw7Upda+g4p+QHvnW0RyTX/SVeJBDM/gCtMARO0cLuT2HcEKnTPvhjV6aGeqrCB/sbNop0Kszm0jsaWU4A==",
      "dev": true,
      "license": "BSD-2-Clause",
      "bin": {
        "esparse": "bin/esparse.js",
        "esvalidate": "bin/esvalidate.js"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/etag": {
      "version": "1.8.1",
      "resolved": "https://registry.npmjs.org/etag/-/etag-1.8.1.tgz",
      "integrity": "sha512-aIL5Fx7mawVa300al2BnEE4iNvo1qETxLrPI/o05L7z6go7fCw1J6EQmbK4FmJ2AS7kgVF/KEZWufBfdClMcPg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/event-target-shim": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/event-target-shim/-/event-target-shim-5.0.1.tgz",
      "integrity": "sha512-i/2XbnSz/uxRCU6+NdVJgKWDTM427+MqYbkQzD321DuCQJUqOuJKIA0IM2+W2xtYHdKOmZ4dR6fExsd4SXL+WQ==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/execa": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/execa/-/execa-5.1.1.tgz",
      "integrity": "sha512-8uSpZZocAZRBAPIEINJj3Lo9HyGitllczc27Eh5YYojjMFMn8yHMDMaUHE2Jqfq05D/wucwI4JGURyXt1vchyg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "cross-spawn": "^7.0.3",
        "get-stream": "^6.0.0",
        "human-signals": "^2.1.0",
        "is-stream": "^2.0.0",
        "merge-stream": "^2.0.0",
        "npm-run-path": "^4.0.1",
        "onetime": "^5.1.2",
        "signal-exit": "^3.0.3",
        "strip-final-newline": "^2.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sindresorhus/execa?sponsor=1"
      }
    },
    "node_modules/exit-x": {
      "version": "0.2.2",
      "resolved": "https://registry.npmjs.org/exit-x/-/exit-x-0.2.2.tgz",
      "integrity": "sha512-+I6B/IkJc1o/2tiURyz/ivu/O0nKNEArIUB5O7zBrlDVJr22SCLH3xTeEry428LvFhRzIA1g8izguxJ/gbNcVQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.8.0"
      }
    },
    "node_modules/expect": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/expect/-/expect-30.5.2.tgz",
      "integrity": "sha512-0LNuMvs8/5mRYhnCR4k+lGV7fqPMs6Bnksda4S3zsCUmdxBpAn4zU4NNzXdq1pMKe/H4W5t/zVIDSJ/H3e0vDA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/expect-utils": "30.5.2",
        "@jest/get-type": "30.5.0",
        "jest-matcher-utils": "30.5.2",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/expect/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/expect/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/expect/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/expect/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/expect/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/expo": {
      "version": "58.1.4",
      "resolved": "https://registry.npmjs.org/expo/-/expo-58.1.4.tgz",
      "integrity": "sha512-I0Ou4jhkz/8w/wrhFnJgyHLSjiAXOrkGnE8d37FuOKLl2BgZXjLYBOxD3h2XEwGvFgaasUeJXdKGS3vjyuMACQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/runtime": "^7.20.0",
        "@expo/cli": "^58.1.26",
        "@expo/config": "~58.0.13",
        "@expo/config-plugins": "~58.0.14",
        "@expo/devtools": "~58.0.2",
        "@expo/dom-webview": "~58.0.2",
        "@expo/fingerprint": "^0.22.0",
        "@expo/local-build-cache-provider": "^58.0.13",
        "@expo/log-box": "^58.0.16",
        "@expo/log-box-utils": "^58.0.2",
        "@expo/metro": "~58.1.1",
        "@expo/metro-config": "~58.0.28",
        "@ungap/structured-clone": "^1.3.0",
        "babel-preset-expo": "~58.0.31",
        "expo-asset": "~58.0.21",
        "expo-constants": "~58.0.16",
        "expo-file-system": "~58.0.18",
        "expo-font": "~58.0.12",
        "expo-keep-awake": "~58.0.4",
        "expo-modules-autolinking": "~58.1.0",
        "expo-modules-cli": "~0.5.0",
        "expo-modules-core": "~58.2.3",
        "pretty-format": "^29.7.0",
        "react-refresh": "^0.14.2",
        "whatwg-url-minimum": "^0.2.0"
      },
      "bin": {
        "expo": "bin/cli",
        "expo-modules": "bin/modules",
        "expo-modules-autolinking": "bin/autolinking",
        "fingerprint": "bin/fingerprint"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || ^26.0.0 || >=27.0.0"
      },
      "peerDependencies": {
        "@expo/dom-webview": "*",
        "@expo/metro-runtime": "*",
        "react": "*",
        "react-dom": "*",
        "react-native": "*",
        "react-native-web": "*",
        "react-native-webview": "*"
      },
      "peerDependenciesMeta": {
        "@expo/dom-webview": {
          "optional": true
        },
        "@expo/metro-runtime": {
          "optional": true
        },
        "react-dom": {
          "optional": true
        },
        "react-native-web": {
          "optional": true
        },
        "react-native-webview": {
          "optional": true
        }
      }
    },
    "node_modules/expo-application": {
      "version": "58.1.2",
      "resolved": "https://registry.npmjs.org/expo-application/-/expo-application-58.1.2.tgz",
      "integrity": "sha512-WYFdNHGaxe/j69oYREhK0cKsKYszuIuz399WXYCP+M1grfO+FCWB/RbuMgaXJsLWlzqhNjA/zLgfJ+33FwrQvw==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-constants": {
      "version": "58.0.16",
      "resolved": "https://registry.npmjs.org/expo-constants/-/expo-constants-58.0.16.tgz",
      "integrity": "sha512-sVETnE1ktBMclc2Ve3qNrHhOCCio75a9JdghnJYGbqblmKfrrfE+lO9K4g9kNtmslIBLTK9Dyty6PbubkXs3Yw==",
      "license": "MIT",
      "dependencies": {
        "@expo/env": "~2.6.0",
        "@expo/require-utils": "^58.0.6"
      },
      "peerDependencies": {
        "expo": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-dev-client": {
      "version": "58.0.23",
      "resolved": "https://registry.npmjs.org/expo-dev-client/-/expo-dev-client-58.0.23.tgz",
      "integrity": "sha512-UHzfjCMgTu+ofeLH1obGzAksKE5euIeOjvyCFkMi4ii8HMGGFvKgv9hCV0U5QTnYJh96q+LmvVKjI6OLG65O3Q==",
      "license": "MIT",
      "dependencies": {
        "expo-dev-launcher": "~58.1.1",
        "expo-dev-menu": "~58.0.13",
        "expo-dev-menu-interface": "~58.0.2",
        "expo-manifests": "~58.0.1",
        "expo-updates-interface": "~58.0.1"
      },
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-dev-launcher": {
      "version": "58.1.1",
      "resolved": "https://registry.npmjs.org/expo-dev-launcher/-/expo-dev-launcher-58.1.1.tgz",
      "integrity": "sha512-K5JWLxyjU899lS8wZQEdpsI51DHL/eTZlF7cz8TAlZlkrR50va5aU84onCFVq1gSxMs9gwC/s07tuzi7QR807w==",
      "license": "MIT",
      "dependencies": {
        "@expo/schema-utils": "^58.0.3",
        "expo-dev-menu": "~58.0.13",
        "expo-manifests": "~58.0.1"
      },
      "peerDependencies": {
        "expo": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-dev-menu": {
      "version": "58.0.13",
      "resolved": "https://registry.npmjs.org/expo-dev-menu/-/expo-dev-menu-58.0.13.tgz",
      "integrity": "sha512-7p1wBpNV8g7hV7GGj8/sllwQi07jJDneZDKZuGpjNL8MIYn7FfjnZbiJIVtP8vZZfb7WHKJFykCbAQCHIM36DQ==",
      "license": "MIT",
      "dependencies": {
        "expo-dev-menu-interface": "~58.0.2"
      },
      "peerDependencies": {
        "expo": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-dev-menu-interface": {
      "version": "58.0.2",
      "resolved": "https://registry.npmjs.org/expo-dev-menu-interface/-/expo-dev-menu-interface-58.0.2.tgz",
      "integrity": "sha512-9InDNbxNWz4cQN7dsvD2+GBd4IFfsnfkWJHMHxwpoa8U3crHxc6oeV5VV4Zgg8uC2IdNjWmhNqtgC2Vdnq/JVg==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-document-picker": {
      "version": "58.0.5",
      "resolved": "https://registry.npmjs.org/expo-document-picker/-/expo-document-picker-58.0.5.tgz",
      "integrity": "sha512-DHv8GhjDwu2BbDWhV2j52iaqwWsA9P7n5nAwreiKRGQSxv0wpF/C0Cqpqj1B72io8E2KXddwxxKPWVPlV/kgtA==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-file-system": {
      "version": "58.0.18",
      "resolved": "https://registry.npmjs.org/expo-file-system/-/expo-file-system-58.0.18.tgz",
      "integrity": "sha512-x8gMl8RBXXyJQQ1LYQj3QzIJEwwyKuu3FSzbUTeQRyk5qBjAZ8BfiDT2qJob45mPx5iBCPzCiQkmw4xeI3SR4Q==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-font": {
      "version": "58.0.12",
      "resolved": "https://registry.npmjs.org/expo-font/-/expo-font-58.0.12.tgz",
      "integrity": "sha512-5m8TJrQ27DT1815P066HBtcHINgD8yuIqH4ca2ZyYwCsPa4QZ8UzOBDtrHnAMWMAlAgol+PGVj9aKeoYov70JA==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*",
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-haptics": {
      "version": "58.0.8",
      "resolved": "https://registry.npmjs.org/expo-haptics/-/expo-haptics-58.0.8.tgz",
      "integrity": "sha512-hxW9LoJQhAJ4hRlGx0DZ10ncs2NFqC/0nfKSnGy1PcpH6e8dJ4/oJO9eOcAG/vFg8k5oonbZkWL7RK9G3729Tg==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-image-loader": {
      "version": "58.0.3",
      "resolved": "https://registry.npmjs.org/expo-image-loader/-/expo-image-loader-58.0.3.tgz",
      "integrity": "sha512-zlHudxC8OObyqCHmvdxJqURI7886KJ0cUJyn7R/a8FOD9fP837xKDN+u4SIt7XsSSVPNXzMd4Y7mN0pmup8NGA==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-image-picker": {
      "version": "58.0.10",
      "resolved": "https://registry.npmjs.org/expo-image-picker/-/expo-image-picker-58.0.10.tgz",
      "integrity": "sha512-yqQC9UYMWSUxk6U0jaS1vE1w+b9Ru0FJmQ3KjUf9Q9oVg5xBxmg8+Ts+usazMAuPoskNIXJ++VZ+uK6br9yUGQ==",
      "license": "MIT",
      "dependencies": {
        "expo-image-loader": "~58.0.3"
      },
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-json-utils": {
      "version": "58.0.1",
      "resolved": "https://registry.npmjs.org/expo-json-utils/-/expo-json-utils-58.0.1.tgz",
      "integrity": "sha512-jNHNElOUPz2/vW3CbDKRn6tTF6eE9wwVbh/Isnqp5c/CdTcONzFVR3YHN3WQ05PnkmieyEqVfeOusOd1X9FDtQ==",
      "license": "MIT"
    },
    "node_modules/expo-keep-awake": {
      "version": "58.0.4",
      "resolved": "https://registry.npmjs.org/expo-keep-awake/-/expo-keep-awake-58.0.4.tgz",
      "integrity": "sha512-zXJJRBwMpWl2Q2Aj9rksMe1ncz6aphOPqYnG3rTkCFALZiM22xQCqpQqBloDcQ6g4RdGTy++lRnsDX7MWpK1qw==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*",
        "react": "*"
      }
    },
    "node_modules/expo-linear-gradient": {
      "version": "58.0.4",
      "resolved": "https://registry.npmjs.org/expo-linear-gradient/-/expo-linear-gradient-58.0.4.tgz",
      "integrity": "sha512-Zn6SilYGJPZ7jPZTksTS5i6Se7/rGjSurCEVFXLBAY+smdcLmbeiy8YV+svZDpAW0N2pFBi8LlgFzHTVshuRfg==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*",
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-local-authentication": {
      "version": "58.0.3",
      "resolved": "https://registry.npmjs.org/expo-local-authentication/-/expo-local-authentication-58.0.3.tgz",
      "integrity": "sha512-noeEnLGIjzawKsNF1mdzx6hUTihaD89AsiWdZGhZFfktwFU9P0dCEn9ed3D3E8WmEGNoejWnNUfImEB3HwIznQ==",
      "license": "MIT",
      "dependencies": {
        "invariant": "^2.2.4"
      },
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-manifests": {
      "version": "58.0.1",
      "resolved": "https://registry.npmjs.org/expo-manifests/-/expo-manifests-58.0.1.tgz",
      "integrity": "sha512-fVeJJ71Fj8FJgcAUggn6QIsm7CTxsXFgekLl4pEPHgON6fmcxog63FGO0sisQ3F6yUWFR4nn8iJmgBp1Exs7ew==",
      "license": "MIT",
      "dependencies": {
        "expo-json-utils": "~58.0.1"
      },
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo-modules-autolinking": {
      "version": "58.1.0",
      "resolved": "https://registry.npmjs.org/expo-modules-autolinking/-/expo-modules-autolinking-58.1.0.tgz",
      "integrity": "sha512-JAegkS+nC4LVEgKMHAnpWhUxs1BYHHaTJnncVW2EQION1bVz0y8/wEglAeGV+oq4BNS1V7s8zCMTZU0hMi28bA==",
      "license": "MIT",
      "dependencies": {
        "@expo/platforms": "^58.0.1",
        "@expo/require-utils": "^58.0.6",
        "@expo/spawn-async": "^1.8.0",
        "chalk": "^4.1.0",
        "commander": "^7.2.0"
      },
      "bin": {
        "expo-modules-autolinking": "bin/expo-modules-autolinking.js"
      }
    },
    "node_modules/expo-modules-cli": {
      "version": "0.5.0",
      "resolved": "https://registry.npmjs.org/expo-modules-cli/-/expo-modules-cli-0.5.0.tgz",
      "integrity": "sha512-uBNKkp5NIMo2bmJiQL36EBLNMeX+2GEIxpz10BioT0EGQTsPcgrV0ypfGy31GtPoFOObyc9ibHhklsOtpzhblw==",
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.20.0",
        "arg": "^5.0.2"
      },
      "bin": {
        "expo-modules": "bin/expo-modules.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || ^26.0.0 || >=27.0.0"
      }
    },
    "node_modules/expo-modules-core": {
      "version": "58.2.3",
      "resolved": "https://registry.npmjs.org/expo-modules-core/-/expo-modules-core-58.2.3.tgz",
      "integrity": "sha512-RJj5y/2KRWsJyW0wrNOpk1lTiiEvPs6TvyR9M5kocODpvW415H9pH2plH0ceTXxMQtRurQoAFxIQEvRngF1k5g==",
      "license": "MIT",
      "dependencies": {
        "expo-modules-jsi": "~58.0.24",
        "expo-modules-macros": "0.33.0",
        "invariant": "^2.2.4"
      },
      "peerDependencies": {
        "react": "*",
        "react-native": "*",
        "react-native-worklets": ">=0.13.0"
      },
      "peerDependenciesMeta": {
        "react-native-worklets": {
          "optional": true
        }
      }
    },
    "node_modules/expo-modules-jsi": {
      "version": "58.0.24",
      "resolved": "https://registry.npmjs.org/expo-modules-jsi/-/expo-modules-jsi-58.0.24.tgz",
      "integrity": "sha512-xoJLTtRaCSuxAhJXY0XJn31puGK0ugzke1At92FsjsQ14N62x55JZeY/4qEgzimLP74Vk6OKyCwgHarQs/WCmw==",
      "license": "MIT",
      "peerDependencies": {
        "react-native": "*"
      }
    },
    "node_modules/expo-modules-macros": {
      "version": "0.33.0",
      "resolved": "https://registry.npmjs.org/expo-modules-macros/-/expo-modules-macros-0.33.0.tgz",
      "integrity": "sha512-ddrT2jbYPYmiHmzcYOixRemFUUK9qQEb5pOBWgoFoW0gj3sGld1CZX0GwblUXeZMyEX65S9vc1bEhIAGVDRA9w==",
      "license": "MIT",
      "optionalDependencies": {
        "@expo/modules-macros-linux-arm64": "0.33.0",
        "@expo/modules-macros-linux-x64": "0.33.0",
        "@expo/modules-macros-win32-arm64": "0.33.0",
        "@expo/modules-macros-win32-x64": "0.33.0"
      }
    },
    "node_modules/expo-notifications": {
      "version": "58.1.12",
      "resolved": "https://registry.npmjs.org/expo-notifications/-/expo-notifications-58.1.12.tgz",
      "integrity": "sha512-RGl31pNb7C1mBzXc8XXx4jb5RDU7b6VfL3cO8Uc1aIQ7AyxE3F0K6F19fZWmXsyZEkZiPDiUbtY1Lw/lRp2Kxg==",
      "license": "MIT",
      "dependencies": {
        "@expo/image-utils": "^0.12.7",
        "abort-controller": "^3.0.0",
        "badgin": "^1.1.5",
        "expo-application": "~58.1.2",
        "expo-constants": "~58.0.16"
      },
      "peerDependencies": {
        "expo": "*",
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-server": {
      "version": "58.1.2",
      "resolved": "https://registry.npmjs.org/expo-server/-/expo-server-58.1.2.tgz",
      "integrity": "sha512-scpiqNAaRtWYfLIgRPECPg5qsclbLZrdGyVCZH7yFZPZBA1jEwxswyOqo6cNUlr0kfjL/4RpENldrvxYqvrJIg==",
      "license": "MIT",
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || ^26.0.0 || >=27.0.0"
      }
    },
    "node_modules/expo-sharing": {
      "version": "58.0.24",
      "resolved": "https://registry.npmjs.org/expo-sharing/-/expo-sharing-58.0.24.tgz",
      "integrity": "sha512-Wn4zdt+2l2uoKI7k/BZc3INnWdXjOg2ig4W2Sh6dd7PFpVI/e7dADjX/XpyjcDMqFyfPZKOObpEPsvqvV+41fQ==",
      "license": "MIT",
      "dependencies": {
        "@expo/config-plugins": "^58.0.14",
        "@expo/config-types": "^58.0.3",
        "@expo/plist": "^0.10.2"
      },
      "peerDependencies": {
        "expo": "*",
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-sqlite": {
      "version": "58.0.19",
      "resolved": "https://registry.npmjs.org/expo-sqlite/-/expo-sqlite-58.0.19.tgz",
      "integrity": "sha512-h9BHTXQFdl/u41W6J8ftFQcxCn2D8AWSdi3hBDOeoMc+da+emEVWwQZJ98z8Q4LPyYt/icgYcHUAmr3FfIghyg==",
      "license": "MIT",
      "dependencies": {
        "await-lock": "^2.2.2"
      },
      "peerDependencies": {
        "expo": "*",
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo-system-ui": {
      "version": "58.0.7",
      "resolved": "https://registry.npmjs.org/expo-system-ui/-/expo-system-ui-58.0.7.tgz",
      "integrity": "sha512-XxrMY93bT8MpZUlc6uRKzkeUoXhBi/Eq8j3qx2pjk0ARCV+0Ed1eqzmgxuAoKZ+10cyOZVSke5Hhi78NVFReuQ==",
      "license": "MIT",
      "dependencies": {
        "@react-native/normalize-colors": "0.88.1",
        "debug": "^4.3.2"
      },
      "peerDependencies": {
        "expo": "*",
        "react-native": "*",
        "react-native-web": "*"
      },
      "peerDependenciesMeta": {
        "react-native-web": {
          "optional": true
        }
      }
    },
    "node_modules/expo-updates-interface": {
      "version": "58.0.1",
      "resolved": "https://registry.npmjs.org/expo-updates-interface/-/expo-updates-interface-58.0.1.tgz",
      "integrity": "sha512-OF+3BtMXtUsXWDfpHVNus9yHpx7WjMwjxDfeeN9LQBYSq/UtYmNNHBSfzChYTuqljWFSOAHRfsDykV9EB73Wlg==",
      "license": "MIT",
      "peerDependencies": {
        "expo": "*"
      }
    },
    "node_modules/expo/node_modules/@expo/cli": {
      "version": "58.1.26",
      "resolved": "https://registry.npmjs.org/@expo/cli/-/cli-58.1.26.tgz",
      "integrity": "sha512-RjJS4DdZyaZUYOuukWvIYM4eJxZoRwjpBk+L7yGex70VBuOeaCMKz4aGaUF5VcNKi9X8ePksRMcMbt7HmolkQg==",
      "license": "MIT",
      "dependencies": {
        "@expo/code-signing-certificates": "^0.0.7",
        "@expo/config": "~58.0.13",
        "@expo/config-plugins": "~58.0.14",
        "@expo/devcert": "^1.2.2",
        "@expo/env": "~2.6.0",
        "@expo/image-utils": "^0.12.7",
        "@expo/inline-modules": "^0.2.11",
        "@expo/json-file": "^11.2.1",
        "@expo/log-box": "^58.0.16",
        "@expo/log-box-utils": "^58.0.2",
        "@expo/metro": "~58.1.1",
        "@expo/metro-config": "58.0.28",
        "@expo/metro-file-map": "^58.0.10",
        "@expo/osascript": "^2.8.1",
        "@expo/package-manager": "^1.14.2",
        "@expo/platforms": "^58.0.1",
        "@expo/plist": "^0.10.2",
        "@expo/prebuild-config": "^58.0.21",
        "@expo/require-utils": "^58.0.6",
        "@expo/router-server": "^58.0.28",
        "@expo/schema-utils": "^58.0.3",
        "@expo/spawn-async": "^1.8.0",
        "@expo/ws-tunnel": "^2.1.2",
        "@expo/xcpretty": "^4.4.6",
        "@react-native/asset-utils": "0.88.2",
        "@react-native/dev-middleware": "0.88.2",
        "@react-native/js-polyfills": "0.88.2",
        "2g": "^1.0.1",
        "accepts": "^1.3.8",
        "agent-cli-detector": "^0.1.8",
        "arg": "^5.0.2",
        "bplist-creator": "0.1.0",
        "bplist-parser": "^0.3.1",
        "chalk": "^4.0.0",
        "ci-info": "^3.3.0",
        "compression": "^1.7.4",
        "connect": "^3.7.0",
        "dnssd-advertise": "^1.1.6",
        "expo-server": "^58.1.2",
        "fetch-nodeshim": "^0.4.10",
        "lan-network": "^0.2.1",
        "multitars": "^1.0.2",
        "node-forge": "^1.4.0",
        "npm-package-arg": "^11.0.0",
        "ora": "^3.4.0",
        "picomatch": "^4.0.4",
        "pretty-format": "^29.7.0",
        "progress": "^2.0.3",
        "prompts": "^2.3.2",
        "resolve-from": "^5.0.0",
        "sandbox-cli-detector": "^0.2.0",
        "semver": "^7.7.4",
        "send": "^0.19.0",
        "slugify": "^1.3.4",
        "stacktrace-parser": "^0.1.10",
        "structured-headers": "^0.4.1",
        "terminal-link": "^2.1.1",
        "tinyglobby": "^0.2.15",
        "toqr": "^0.1.1",
        "wrap-ansi": "^7.0.0",
        "ws": "^8.12.1"
      },
      "bin": {
        "expo-internal": "bin/cli.js"
      },
      "peerDependencies": {
        "expo": "*",
        "expo-mcp": "*",
        "expo-router": "*",
        "react-native": "*"
      },
      "peerDependenciesMeta": {
        "expo-mcp": {
          "optional": true
        },
        "expo-router": {
          "optional": true
        },
        "react-native": {
          "optional": true
        }
      }
    },
    "node_modules/expo/node_modules/accepts": {
      "version": "1.3.9",
      "resolved": "https://registry.npmjs.org/accepts/-/accepts-1.3.9.tgz",
      "integrity": "sha512-rE953YTErUDjIGLSJLf0OXT8AsdAFY8mI6ghNtJxWLNz5LqNYWCIJ8QfIZlDQI+QtmVUOGB59UrxMVdZ1Kni9Q==",
      "license": "MIT",
      "dependencies": {
        "mime-types": "~2.1.34",
        "negotiator": "~0.6.5"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/expo/node_modules/ansi-styles": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-5.2.0.tgz",
      "integrity": "sha512-Cxwpt2SfTzTtXcfOlzGEee8O+c+MmUgGrNiBcXnuWxuFJHe6a5Hz7qwhwe5OgaSYI0IJvkLqWX1ASG+cJOkEiA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/expo/node_modules/expo-asset": {
      "version": "58.0.21",
      "resolved": "https://registry.npmjs.org/expo-asset/-/expo-asset-58.0.21.tgz",
      "integrity": "sha512-qaJmuTtswggXdBQfiUdpxrVGM7l+tH8iEDHwVDMuxyCF/kAau8sUGVuWrDKYNW4yAx7Z8ncgsT8s27pXjRH5GA==",
      "license": "MIT",
      "dependencies": {
        "@expo/image-utils": "^0.12.7",
        "expo-constants": "~58.0.16"
      },
      "peerDependencies": {
        "expo": "*",
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/expo/node_modules/mime-db": {
      "version": "1.52.0",
      "resolved": "https://registry.npmjs.org/mime-db/-/mime-db-1.52.0.tgz",
      "integrity": "sha512-sPU4uV7dYlvtWJxwwxHD0PuihVNiE7TyAbQ5SWxDCB9mUYvOgroQOwYQQOKPJ8CIbE+1ETVlOoK1UC2nU3gYvg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/expo/node_modules/mime-types": {
      "version": "2.1.35",
      "resolved": "https://registry.npmjs.org/mime-types/-/mime-types-2.1.35.tgz",
      "integrity": "sha512-ZDY+bPm5zTTF+YpCrAU9nK0UgICYPT0QtT1NZWFv4s++TNkcgVaT0g6+4R2uI4MjQjzysHB1zxuWL50hzaeXiw==",
      "license": "MIT",
      "dependencies": {
        "mime-db": "1.52.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/expo/node_modules/negotiator": {
      "version": "0.6.5",
      "resolved": "https://registry.npmjs.org/negotiator/-/negotiator-0.6.5.tgz",
      "integrity": "sha512-vW9jHoEh5h9LhFq1ty5UHkTKj41A4KXFxNhGt9NjLgftg+90zM0JztED16gRa9p+b/8R36ACwBTomlsQVgXnFQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/expo/node_modules/pretty-format": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/pretty-format/-/pretty-format-29.7.0.tgz",
      "integrity": "sha512-Pdlw/oPxN+aXdmM9R00JVC9WVFoCLTKJvDVLgmJ+qAffBMxsV85l/Lu7sNx4zSzPyoL2euImuEwHhOXdEgNFZQ==",
      "license": "MIT",
      "dependencies": {
        "@jest/schemas": "^29.6.3",
        "ansi-styles": "^5.0.0",
        "react-is": "^18.0.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/expo/node_modules/react-is": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-18.3.1.tgz",
      "integrity": "sha512-/LLMVyas0ljjAtoYiPqYiL8VWXzUUdThrmU5+n20DZv+a+ClRoevUzw5JxU+Ieh5/c87ytoTBV9G1FiKfNJdmg==",
      "license": "MIT"
    },
    "node_modules/expo/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/exponential-backoff": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/exponential-backoff/-/exponential-backoff-3.1.3.tgz",
      "integrity": "sha512-ZgEeZXj30q+I0EN+CbSSpIyPaJ5HVQD18Z1m+u1FXbAeT94mr1zw50q4q6jiiC447Nl/YTcIYSAftiGqetwXCA==",
      "license": "Apache-2.0"
    },
    "node_modules/fast-deep-equal": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/fast-deep-equal/-/fast-deep-equal-3.1.3.tgz",
      "integrity": "sha512-f3qQ9oQy9j2AhBe/H9VC91wLmKBCCU/gDOnKNAYG5hswO7BLKj09Hc5HYNz9cGI++xlpDCIgDaitVs03ATR84Q==",
      "license": "MIT"
    },
    "node_modules/fast-json-stable-stringify": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/fast-json-stable-stringify/-/fast-json-stable-stringify-2.1.0.tgz",
      "integrity": "sha512-lhd/wF+Lk98HZoTCtlVraHtfh5XYijIjalXck7saUtuanSDyLMxnHhSXEDJqHxD7msR8D0uCmqlkwjCV8xvwHw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/fb-dotslash": {
      "version": "0.5.8",
      "resolved": "https://registry.npmjs.org/fb-dotslash/-/fb-dotslash-0.5.8.tgz",
      "integrity": "sha512-XHYLKk9J4BupDxi9bSEhkfss0m+Vr9ChTrjhf9l2iw3jB5C7BnY4GVPoMcqbrTutsKJso6yj2nAB6BI/F2oZaA==",
      "license": "(MIT OR Apache-2.0)",
      "bin": {
        "dotslash": "bin/dotslash"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/fb-watchman": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/fb-watchman/-/fb-watchman-2.0.4.tgz",
      "integrity": "sha512-tGQtaoYisPDriJBN0mT5yZSyNETnJGA1gTYxaVRAE5KUO3LI9kPUc9WIu8JXcxaIci+faIKlzXqXyPgrmubtBQ==",
      "license": "MIT",
      "dependencies": {
        "bser": "2.1.2"
      }
    },
    "node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/fetch-nodeshim": {
      "version": "0.4.12",
      "resolved": "https://registry.npmjs.org/fetch-nodeshim/-/fetch-nodeshim-0.4.12.tgz",
      "integrity": "sha512-DxrjbMfYLxVX6jxRDewznK5LqRftGWVt+BWCmz/07iQZ4YswOOiIclmyWfzACC9/f/lShnBqVky+HBMSrVvy0g==",
      "license": "MIT"
    },
    "node_modules/fill-range": {
      "version": "7.1.1",
      "resolved": "https://registry.npmjs.org/fill-range/-/fill-range-7.1.1.tgz",
      "integrity": "sha512-YsGpe3WHLK8ZYi4tWDg2Jy3ebRz2rXowDxnld4bkQB00cc/1Zw9AWnC0i9ztDJitivtQvaI9KaLyKrc+hBW0yg==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "to-regex-range": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/finalhandler": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/finalhandler/-/finalhandler-1.1.2.tgz",
      "integrity": "sha512-aAWcW57uxVNrQZqFXjITpW3sIUQmHGG3qSb9mUah9MgMC4NeWhNOlNjXEYq3HjRAvL6arUviZGGJsBg6z0zsWA==",
      "license": "MIT",
      "dependencies": {
        "debug": "2.6.9",
        "encodeurl": "~1.0.2",
        "escape-html": "~1.0.3",
        "on-finished": "~2.3.0",
        "parseurl": "~1.3.3",
        "statuses": "~1.5.0",
        "unpipe": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/finalhandler/node_modules/debug": {
      "version": "2.6.9",
      "resolved": "https://registry.npmjs.org/debug/-/debug-2.6.9.tgz",
      "integrity": "sha512-bC7ElrdJaJnPbAP+1EotYvqZsb3ecl5wi6Bfi6BJTUcNowp6cvspg0jXznRTKDjm/E7AdgFBVeAPVMNcKGsHMA==",
      "license": "MIT",
      "dependencies": {
        "ms": "2.0.0"
      }
    },
    "node_modules/finalhandler/node_modules/ms": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.0.0.tgz",
      "integrity": "sha512-Tpp60P6IUJDTuOq/5Z8cdskzJujfwqfOTkrwIwj7IRISpnkJnT6SyJ4PCPnGMoFjC9ddhal5KVIYtAt97ix05A==",
      "license": "MIT"
    },
    "node_modules/find-up": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/find-up/-/find-up-4.1.0.tgz",
      "integrity": "sha512-PpOwAdQ/YlXQ2vj8a3h8IipDuYRi3wceVQQGYWxNINccq40Anw7BlsEXCMbt1Zt+OLA6Fq9suIpIWD0OsnISlw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "locate-path": "^5.0.0",
        "path-exists": "^4.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/flow-enums-runtime": {
      "version": "0.0.6",
      "resolved": "https://registry.npmjs.org/flow-enums-runtime/-/flow-enums-runtime-0.0.6.tgz",
      "integrity": "sha512-3PYnM29RFXwvAN6Pc/scUfkI7RwhQ/xqyLUyPNlXUp9S40zI8nup9tUSrTLSVnWGBN38FNiGWbwZOB6uR4OGdw==",
      "license": "MIT"
    },
    "node_modules/flow-estree": {
      "version": "0.327.0",
      "resolved": "https://registry.npmjs.org/flow-estree/-/flow-estree-0.327.0.tgz",
      "integrity": "sha512-f9vK751YUzD0qaHSpKc5/qQM6gqOlgGS+4ZRqTNcZOpVqn3mC55yEQ6dUG2K1eaVm5FbKkz9CFWe6XNvrkQFQg==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/flow-parser": {
      "version": "0.327.0",
      "resolved": "https://registry.npmjs.org/flow-parser/-/flow-parser-0.327.0.tgz",
      "integrity": "sha512-/MYZ5hXWf5ozpbdfUDmazMgQXviLxWEiRLH3MppEGDdW0itRVqmB5UaU7QX+SBCDNiq+gEesSVn8nlxmPDyDkw==",
      "license": "MIT",
      "dependencies": {
        "flow-estree": "0.327.0"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/foreground-child": {
      "version": "3.3.1",
      "resolved": "https://registry.npmjs.org/foreground-child/-/foreground-child-3.3.1.tgz",
      "integrity": "sha512-gIXjKqtFuWEgzFRJA9WCQeSJLZDjgJUOMCMzxtvFq/37KojM1BFGufqsCy0r4qSQmYLsZYMeyRqzIWOMup03sw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "cross-spawn": "^7.0.6",
        "signal-exit": "^4.0.1"
      },
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/foreground-child/node_modules/signal-exit": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-4.1.0.tgz",
      "integrity": "sha512-bzyZ1e88w9O1iNJbKnOlvYTrWPDl46O1bG0D3XInv+9tkPrxrN8jUUTiFlDkkmKWgn1M6CfIA13SuGqOa9Korw==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/fresh": {
      "version": "0.5.2",
      "resolved": "https://registry.npmjs.org/fresh/-/fresh-0.5.2.tgz",
      "integrity": "sha512-zJ2mQYM18rEFOudeV4GShTGIQ7RbzA7ozbU9I/XBpm7kqgMywgmylMwXHxZJmkVoYkna9d2pVXVXPdYTP9ej8Q==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/fs.realpath": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/fs.realpath/-/fs.realpath-1.0.0.tgz",
      "integrity": "sha512-OO0pH2lK6a0hZnAdau5ItzHPI6pUlvI7jMVnxUQRtw4owF2wk8lOSabtGDCTP4Ggrg2MbGnWO9X8K1t4+fGMDw==",
      "dev": true,
      "license": "ISC",
      "peer": true
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "peer": true,
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/function-bind": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz",
      "integrity": "sha512-7XHNxH7qX9xG5mIwxkhumTox/MIRNcOgDrxWsMt2pAr23WHp6MrRlN7FBSFpCpr+oVO0F744iUgR82nJMfG2SA==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/gensync": {
      "version": "1.0.0-beta.2",
      "resolved": "https://registry.npmjs.org/gensync/-/gensync-1.0.0-beta.2.tgz",
      "integrity": "sha512-3hN7NaskYvMDLQY55gnW3NQ+mesEAepTqlg+VEbj7zzqEMBVNhzcGYYeqFo/TlYz6eQiFcp1HcsCZO+nGgS8zg==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/get-caller-file": {
      "version": "2.0.5",
      "resolved": "https://registry.npmjs.org/get-caller-file/-/get-caller-file-2.0.5.tgz",
      "integrity": "sha512-DyFP3BM/3YHTQOCUL/w0OZHR0lpKeGrxotcHWcqNEdnltqFwXVfhEBQ94eIo34AfQpo0rGki4cyIiftY06h2Fg==",
      "license": "ISC",
      "engines": {
        "node": "6.* || 8.* || >= 10.*"
      }
    },
    "node_modules/get-package-type": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/get-package-type/-/get-package-type-0.1.0.tgz",
      "integrity": "sha512-pjzuKtY64GYfWizNAJ0fr9VqttZkNiK2iS430LtIHzjBEr6bX8Am2zm4sW4Ro5wjWW5cAlRL1qAMTcXbjNAO2Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8.0.0"
      }
    },
    "node_modules/get-stream": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/get-stream/-/get-stream-6.0.1.tgz",
      "integrity": "sha512-ts6Wi+2j3jQjqi70w5AlN8DFnkSwC+MqmxEzdEALB2qXZYV3X/b1CTfgPLGJNMeAWxdPfU8FO1ms3NUfaHCPYg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/gifted-charts-core": {
      "version": "0.1.85",
      "resolved": "https://registry.npmjs.org/gifted-charts-core/-/gifted-charts-core-0.1.85.tgz",
      "integrity": "sha512-D/sxlSF19OE+0MZZPk/k91vt9r3oUJuTnfPcWAFMoXcVlVAyNu7MLGit2Hx1SwHB0hJSBz0VKaWoynTP2guJoQ==",
      "license": "MIT",
      "peerDependencies": {
        "react": "*",
        "react-native": "*",
        "react-native-svg": "*"
      }
    },
    "node_modules/glob": {
      "version": "7.2.3",
      "resolved": "https://registry.npmjs.org/glob/-/glob-7.2.3.tgz",
      "integrity": "sha512-nFR0zLpU2YCaRxwoCJvL6UvCH2JFyFVIvwTLsIf21AuHlMskA1hhTdk+LlYJtOlYt9v6dvszD2BGRqBL+iQK9Q==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "ISC",
      "peer": true,
      "dependencies": {
        "fs.realpath": "^1.0.0",
        "inflight": "^1.0.4",
        "inherits": "2",
        "minimatch": "^3.1.1",
        "once": "^1.3.0",
        "path-is-absolute": "^1.0.0"
      },
      "engines": {
        "node": "*"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/glob/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT",
      "peer": true
    },
    "node_modules/glob/node_modules/brace-expansion": {
      "version": "1.1.22",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-1.1.22.tgz",
      "integrity": "sha512-CKLDTuSsN0+r1ThM0WkzzBI7dnPI6xEGfa/JnVYIK9JNBA1N1NyPwXVHor//NKD/y3sDxp764sZdLhFK7pH8XQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "balanced-match": "^1.0.0",
        "concat-map": "0.0.1"
      }
    },
    "node_modules/glob/node_modules/minimatch": {
      "version": "3.1.5",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-3.1.5.tgz",
      "integrity": "sha512-VgjWUsnnT6n+NUk6eZq77zeFdpW2LWDzP6zFGrCbHXiYNul5Dzqk2HHQ5uFH2DNW5Xbp8+jVzaeNt94ssEEl4w==",
      "dev": true,
      "license": "ISC",
      "peer": true,
      "dependencies": {
        "brace-expansion": "^1.1.7"
      },
      "engines": {
        "node": "*"
      }
    },
    "node_modules/graceful-fs": {
      "version": "4.2.12",
      "resolved": "https://registry.npmjs.org/graceful-fs/-/graceful-fs-4.2.12.tgz",
      "integrity": "sha512-iuyGF2E4oafQfPsRrG2wtY2ILupMhvtdrhzrxB+0VcjsPpSPttpfYdjnGFGsTi5MaJFjI1jOKHPQ6UTbTj9TAw==",
      "license": "BlueOak-1.0.0"
    },
    "node_modules/has-flag": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/has-flag/-/has-flag-4.0.0.tgz",
      "integrity": "sha512-EykJT/Q1KjTWctppgIAgfSO0tKVuZUjhgMr17kqTumMl6Afv3EISleU7qZUzoXDFTAHTDC4NOoG/ZxU3EvlMPQ==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/hasown": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/hasown/-/hasown-2.0.4.tgz",
      "integrity": "sha512-T2UbfbBEF32wiepXIsMlTW9+dDYC6wMh/t/vYA4tuOMKqWz/n3vr1NFSxQiyP+zk2mXsoMA/i/7qV6LKut1t1A==",
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/hermes-compiler": {
      "version": "260318099.0.5",
      "resolved": "https://registry.npmjs.org/hermes-compiler/-/hermes-compiler-260318099.0.5.tgz",
      "integrity": "sha512-4Gze+pGTGTUBRmnv6LtdOMo6ZzMMh3hEkvDiWzvuNL5LM0EO5YGhr8xh3fRjFaEqReUwEGjJGcGgEPFe9+E6Gw==",
      "license": "MIT"
    },
    "node_modules/hosted-git-info": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/hosted-git-info/-/hosted-git-info-7.0.2.tgz",
      "integrity": "sha512-puUZAUKT5m8Zzvs72XWy3HtvVbTWljRE66cP60bxJzAqf2DgICo7lYTY2IHUmLnNpjYvw5bvmoHvPc0QO2a62w==",
      "license": "ISC",
      "dependencies": {
        "lru-cache": "^10.0.1"
      },
      "engines": {
        "node": "^16.14.0 || >=18.0.0"
      }
    },
    "node_modules/hosted-git-info/node_modules/lru-cache": {
      "version": "10.4.3",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-10.4.3.tgz",
      "integrity": "sha512-JNAzZcXrCt42VGLuYz0zfAzDfAvJWW6AfYlDBQyDV5DClI2m5sAmK+OIO7s59XfsRsWHp02jAJrRadPRGTt6SQ==",
      "license": "ISC"
    },
    "node_modules/html-encoding-sniffer": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/html-encoding-sniffer/-/html-encoding-sniffer-4.0.0.tgz",
      "integrity": "sha512-Y22oTqIU4uuPgEemfz7NDJz6OeKf12Lsu+QC+s3BVpda64lTiMYCyGwg5ki4vFxkMwQdeZDl2adZoqUgdFuTgQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "whatwg-encoding": "^3.1.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/html-escaper": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/html-escaper/-/html-escaper-2.0.2.tgz",
      "integrity": "sha512-H2iMtd0I4Mt5eYiapRdIDjp+XzelXQ0tFE4JS7YFwFevXXMmOp9myNrUvCg0D6ws8iqkRPBfKHgbwig1SmlLfg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/http-errors": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/http-errors/-/http-errors-2.0.1.tgz",
      "integrity": "sha512-4FbRdAX+bSdmo4AUFuS0WNiPz8NgFt+r8ThgNWmlrjQjt1Q7ZR9+zTlce2859x4KSXrwIsaeTqDoKQmtP8pLmQ==",
      "license": "MIT",
      "dependencies": {
        "depd": "~2.0.0",
        "inherits": "~2.0.4",
        "setprototypeof": "~1.2.0",
        "statuses": "~2.0.2",
        "toidentifier": "~1.0.1"
      },
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/http-errors/node_modules/statuses": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/statuses/-/statuses-2.0.2.tgz",
      "integrity": "sha512-DvEy55V3DB7uknRo+4iOGT5fP1slR8wQohVdknigZPMpMstaKJQWhwiYBACJE3Ul2pTnATihhBYnRhZQHGBiRw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/http-proxy-agent": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/http-proxy-agent/-/http-proxy-agent-7.0.2.tgz",
      "integrity": "sha512-T1gkAiYYDWYx3V5Bmyu7HcfcvL7mUrTWiM6yOfa3PIphViJ/gFPbvidQ+veqSOHci/PxBcDabeUNCzpOODJZig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.0",
        "debug": "^4.3.4"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/https-proxy-agent": {
      "version": "7.0.6",
      "resolved": "https://registry.npmjs.org/https-proxy-agent/-/https-proxy-agent-7.0.6.tgz",
      "integrity": "sha512-vK9P5/iUfdl95AI+JVyUuIcVtd4ofvtrOr3HNtM2yxC9bnMbEdp3x01OhQNnjb8IJYi38VlTE3mBXwcfvywuSw==",
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.2",
        "debug": "4"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/human-signals": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/human-signals/-/human-signals-2.1.0.tgz",
      "integrity": "sha512-B4FFZ6q/T2jhhksgkbEW3HBvWIfDW85snkQgawt07S7J5QXTk6BkNV+0yAeZrM5QpMAdYlocGoljn0sJ/WQkFw==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=10.17.0"
      }
    },
    "node_modules/iconv-lite": {
      "version": "0.6.3",
      "resolved": "https://registry.npmjs.org/iconv-lite/-/iconv-lite-0.6.3.tgz",
      "integrity": "sha512-4fCk79wshMdzMp2rH06qWrJE4iolqLhCUH+OiuIgU++RB0+94NlDL81atO7GX55uUKueo0txHNtvEyI6D7WdMw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "safer-buffer": ">= 2.1.2 < 3.0.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/ignore": {
      "version": "5.3.2",
      "resolved": "https://registry.npmjs.org/ignore/-/ignore-5.3.2.tgz",
      "integrity": "sha512-hsBTNUqQTDwkWtcdYI2i06Y/nUBEsNEDJKjWdigLvegy8kDuJAS8uRlpkkcQpyEXL0Z/pjDy5HBmMjRCJ2gq+g==",
      "license": "MIT",
      "engines": {
        "node": ">= 4"
      }
    },
    "node_modules/import-local": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/import-local/-/import-local-3.2.0.tgz",
      "integrity": "sha512-2SPlun1JUPWoM6t3F0dw0FkCF/jWY8kttcY4f599GLTSjh2OCuuhdTkJQsEcZzBqbXZGKMK2OqW1oZsjtf/gQA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "pkg-dir": "^4.2.0",
        "resolve-cwd": "^3.0.0"
      },
      "bin": {
        "import-local-fixture": "fixtures/cli.js"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/imurmurhash": {
      "version": "0.1.4",
      "resolved": "https://registry.npmjs.org/imurmurhash/-/imurmurhash-0.1.4.tgz",
      "integrity": "sha512-JmXMZ6wuvDmLiHEml9ykzqO6lwFbof0GG4IkcGaENdCRDDmMVnny7s5HsIgHCbaq0w2MyPhDqkhTUgS2LU2PHA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.8.19"
      }
    },
    "node_modules/indent-string": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/indent-string/-/indent-string-4.0.0.tgz",
      "integrity": "sha512-EdDDZu4A2OyIK7Lr/2zG+w5jmbuk1DVBnEwREQvBzspBJkCEbRa8GxU1lghYcaGJCnRWibjDXlq779X1/y5xwg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/inflight": {
      "version": "1.0.6",
      "resolved": "https://registry.npmjs.org/inflight/-/inflight-1.0.6.tgz",
      "integrity": "sha512-k92I/b08q4wvFscXCLvqfsHCrjrF7yiXsQuIVvVE7N82W3+aqpzuUdBbfhWcy/FZR3/4IgflMgKLOsvPDrGCJA==",
      "deprecated": "This module is not supported, and leaks memory. Do not use it. Check out lru-cache if you want a good and tested way to coalesce async requests by a key value, which is much more comprehensive and powerful.",
      "dev": true,
      "license": "ISC",
      "peer": true,
      "dependencies": {
        "once": "^1.3.0",
        "wrappy": "1"
      }
    },
    "node_modules/inherits": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/inherits/-/inherits-2.0.4.tgz",
      "integrity": "sha512-k/vGaX4/Yla3WzyMCvTQOXYeIHvqOKtnqBduzTHpzpQZzAskKMhZ2K+EnBiSM9zGSoIFeMpXKxa4dYeZIQqewQ==",
      "license": "ISC"
    },
    "node_modules/invariant": {
      "version": "2.2.4",
      "resolved": "https://registry.npmjs.org/invariant/-/invariant-2.2.4.tgz",
      "integrity": "sha512-phJfQVBuaJM5raOpJjSfkiD6BpbCE4Ns//LaXl6wGYtUBY83nWS6Rf9tXm2e8VaK60JEjYldbPif/A2B1C2gNA==",
      "license": "MIT",
      "dependencies": {
        "loose-envify": "^1.0.0"
      }
    },
    "node_modules/is-arrayish": {
      "version": "0.2.1",
      "resolved": "https://registry.npmjs.org/is-arrayish/-/is-arrayish-0.2.1.tgz",
      "integrity": "sha512-zz06S8t0ozoDXMG+ube26zeCTNXcKIPJZJi8hBrF4idCLms4CG9QtK7qBl1boi5ODzFpjswb5JPmHCbMpjaYzg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/is-core-module": {
      "version": "2.19.0",
      "resolved": "https://registry.npmjs.org/is-core-module/-/is-core-module-2.19.0.tgz",
      "integrity": "sha512-9RFA8t3DI4yJRmG7MC+rbUmT7pRwW+YdIUdHqSmXgsjNdFNRqqWmlZm8iVxqL6SvuGXFK+MUhGZVPa68KUbZHw==",
      "license": "MIT",
      "dependencies": {
        "hasown": "^2.0.4"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/is-docker": {
      "version": "2.2.1",
      "resolved": "https://registry.npmjs.org/is-docker/-/is-docker-2.2.1.tgz",
      "integrity": "sha512-F+i2BKsFrH66iaUFc0woD8sLy8getkwTwtOBjvs56Cx4CgJDeKQeqfz8wAYiSb8JOprWhHH5p77PbmYCvvUuXQ==",
      "license": "MIT",
      "bin": {
        "is-docker": "cli.js"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-extglob": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/is-extglob/-/is-extglob-2.1.1.tgz",
      "integrity": "sha512-SbKbANkN603Vi4jEZv49LeVJMn4yGwsbzZworEoyEiutsN3nJYdbO36zfhGJ6QEDpOZIFkDtnq5JRxmvl3jsoQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-fullwidth-code-point": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/is-fullwidth-code-point/-/is-fullwidth-code-point-3.0.0.tgz",
      "integrity": "sha512-zymm5+u+sCsSWyD9qNaejV3DFvhCKclKdizYaJUuHA83RLjb7nSuGnddCHGv0hk+KY7BMAlsWeK4Ueg6EV6XQg==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/is-generator-fn": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/is-generator-fn/-/is-generator-fn-2.1.0.tgz",
      "integrity": "sha512-cTIB4yPYL/Grw0EaSzASzg6bBy9gqCofvWN8okThAYIxKJZC+udlRAmGbM0XLeniEJSs8uEgHPGuHSe1XsOLSQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/is-glob": {
      "version": "4.0.3",
      "resolved": "https://registry.npmjs.org/is-glob/-/is-glob-4.0.3.tgz",
      "integrity": "sha512-xelSayHH36ZgE7ZWhli7pW34hNbNl8Ojv5KVmkJD4hBdD3th8Tfk9vYasLM+mXWOZhFkgZfxhLSnrwRr4elSSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-extglob": "^2.1.1"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-number": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/is-number/-/is-number-7.0.0.tgz",
      "integrity": "sha512-41Cifkg6e8TylSpdtTpeLVMqvSBEVzTttHvERD741+pnZ8ANv0004MRL43QKPDlK9cGvNp6NZWZUBlbGXYxxng==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=0.12.0"
      }
    },
    "node_modules/is-potential-custom-element-name": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/is-potential-custom-element-name/-/is-potential-custom-element-name-1.0.1.tgz",
      "integrity": "sha512-bCYeRA2rVibKZd+s2625gGnGF/t7DSqDs4dP7CrLA1m7jKWz6pps0LpYLJN8Q64HtmPKJ1hrN3nzPNKFEKOUiQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/is-stream": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/is-stream/-/is-stream-2.0.1.tgz",
      "integrity": "sha512-hFoiJiTl63nn+kstHGBtewWSKnQLpyb155KHheA1l39uvtO9nWIop1p3udqPcUd/xbF1VLMO4n7OI6p7RbngDg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-wsl": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/is-wsl/-/is-wsl-2.2.0.tgz",
      "integrity": "sha512-fKzAra0rGJUUBwGBgNkHZuToZcn+TtXHpeCgmkMJMMYx1sQDYaCSyjJBSCa2nH1DGm7s3n1oBnohoVTBaN7Lww==",
      "license": "MIT",
      "dependencies": {
        "is-docker": "^2.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/isexe": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/isexe/-/isexe-2.0.0.tgz",
      "integrity": "sha512-RHxMLp9lnKHGHRng9QFhRCMbYAcVpn69smSGcq3f36xjgVVWThj4qqLbTLlq7Ssj8B+fIQ1EuCEGI2lKsyQeIw==",
      "license": "ISC"
    },
    "node_modules/istanbul-lib-coverage": {
      "version": "3.2.2",
      "resolved": "https://registry.npmjs.org/istanbul-lib-coverage/-/istanbul-lib-coverage-3.2.2.tgz",
      "integrity": "sha512-O8dpsF+r0WV/8MNRKfnmrtCWhuKjxrq2w+jpzBL5UZKTi2LeVWnWOmWRxFlesJONmc+wLAGvKQZEOanko0LFTg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/istanbul-lib-instrument": {
      "version": "5.2.1",
      "resolved": "https://registry.npmjs.org/istanbul-lib-instrument/-/istanbul-lib-instrument-5.2.1.tgz",
      "integrity": "sha512-pzqtp31nLv/XFOzXGuvhCb8qhjmTVo5vjVk19XE4CRlSWz0KoeJ3bw9XsA7nOp9YBf4qHjwBxkDzKcME/J29Yg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "peer": true,
      "dependencies": {
        "@babel/core": "^7.12.3",
        "@babel/parser": "^7.14.7",
        "@istanbuljs/schema": "^0.1.2",
        "istanbul-lib-coverage": "^3.2.0",
        "semver": "^6.3.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/istanbul-lib-report": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/istanbul-lib-report/-/istanbul-lib-report-3.0.1.tgz",
      "integrity": "sha512-GCfE1mtsHGOELCU8e/Z7YWzpmybrx/+dSTfLrvY8qRmaY6zXTKWn6WQIjaAFw069icm6GVMNkgu0NzI4iPZUNw==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "istanbul-lib-coverage": "^3.0.0",
        "make-dir": "^4.0.0",
        "supports-color": "^7.1.0"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/istanbul-lib-source-maps": {
      "version": "5.0.6",
      "resolved": "https://registry.npmjs.org/istanbul-lib-source-maps/-/istanbul-lib-source-maps-5.0.6.tgz",
      "integrity": "sha512-yg2d+Em4KizZC5niWhQaIomgf5WlL4vOOjZ5xGCmF8SnPE/mDWWXgvRExdcpCgh9lLRRa1/fSYp2ymmbJ1pI+A==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@jridgewell/trace-mapping": "^0.3.23",
        "debug": "^4.1.1",
        "istanbul-lib-coverage": "^3.0.0"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/istanbul-reports": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/istanbul-reports/-/istanbul-reports-3.2.0.tgz",
      "integrity": "sha512-HGYWWS/ehqTV3xN10i23tkPkpH46MLCIMFNCaaKNavAXTF1RkqxawEPtnjnGZ6XKSInBKkiOA5BKS+aZiY3AvA==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "html-escaper": "^2.0.0",
        "istanbul-lib-report": "^3.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jackspeak": {
      "version": "3.4.3",
      "resolved": "https://registry.npmjs.org/jackspeak/-/jackspeak-3.4.3.tgz",
      "integrity": "sha512-OGlZQpz2yfahA/Rd1Y8Cd9SIEsqvXkLVoSw/cgwhnhFMDbsQFeZYoJJ7bIZBS9BcamUW96asq/npPWugM+RQBw==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "@isaacs/cliui": "^8.0.2"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      },
      "optionalDependencies": {
        "@pkgjs/parseargs": "^0.11.0"
      }
    },
    "node_modules/jest": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest/-/jest-30.5.2.tgz",
      "integrity": "sha512-3gnpdBIza8ijCl3iMV9ChE3hSt1+46865qqod863gQtJr1DixOkAU5DoGbi3u+XlRcw++BhZQMu/y4xBdHBvSQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/core": "30.5.2",
        "@jest/types": "30.5.1",
        "import-local": "^3.2.0",
        "jest-cli": "30.5.2"
      },
      "bin": {
        "jest": "bin/jest.js"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "node-notifier": "^8.0.1 || ^9.0.0 || ^10.0.0"
      },
      "peerDependenciesMeta": {
        "node-notifier": {
          "optional": true
        }
      }
    },
    "node_modules/jest-changed-files": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-changed-files/-/jest-changed-files-30.5.1.tgz",
      "integrity": "sha512-0+bvMM/ENhDI29Z8q1r4HxiDIi4G5tnBmSw4esfPQoj9q8Nik7KIyuxHkTVnnniJQf05SxpGaKDQ+4h28ynGPg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "execa": "^5.1.1",
        "jest-util": "30.5.1",
        "p-limit": "^3.1.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-changed-files/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-changed-files/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-changed-files/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-changed-files/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-changed-files/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-circus": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-circus/-/jest-circus-30.5.2.tgz",
      "integrity": "sha512-vffFgjs5JSJ9q4ds1vNW3klKYPJfYfIY61LT/zaZgvTeASJOWZUt8LBfHgIcV4rwxlPBLl/ePBGccHEclS4PlQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/environment": "30.5.2",
        "@jest/expect": "30.5.2",
        "@jest/test-result": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "co": "^4.6.0",
        "dedent": "^1.6.0",
        "is-generator-fn": "^2.1.0",
        "jest-each": "30.5.2",
        "jest-matcher-utils": "30.5.2",
        "jest-message-util": "30.5.1",
        "jest-runtime": "30.5.2",
        "jest-snapshot": "30.5.2",
        "jest-util": "30.5.1",
        "p-limit": "^3.1.0",
        "pretty-format": "30.5.1",
        "pure-rand": "^7.0.0",
        "slash": "^3.0.0",
        "stack-utils": "^2.0.6"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-circus/node_modules/@jest/environment": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-30.5.2.tgz",
      "integrity": "sha512-nwFPOUMbmsjNNRCpnJpB9HbSZu4C07wDDds++5j+j1MezzPLxMPDdbdUVjr2o4RULDOValnDd70taPFI1EtxAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-circus/node_modules/@jest/fake-timers": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-30.5.2.tgz",
      "integrity": "sha512-GKk0h0tKT5SpDPxDhPg3r9mm5s8/YCBzVNMOGdRiQXwUiMsjU10mVPlMaQstH6/cu50vOb8N9oQUMETHuwwxKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@sinonjs/fake-timers": "^15.4.0",
        "@types/node": "*",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-circus/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-circus/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-circus/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-circus/node_modules/@sinonjs/fake-timers": {
      "version": "15.5.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-15.5.0.tgz",
      "integrity": "sha512-i7HpIYIsUmdSTQbtBjs2b3VqMgDsVDWfzVPV3MuUrXVqJNZmzFB8YJeM9SPms2bGg5zg7HvKH31sPS1WoLLRFg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@sinonjs/commons": "^3.0.1"
      }
    },
    "node_modules/jest-circus/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-circus/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-cli": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-cli/-/jest-cli-30.5.2.tgz",
      "integrity": "sha512-YYYxUUVjFgPvgEleKNKMaYGIFgR3l3832Cl0kRL/oCiDZ03v7wImUtquHl2OOBCCNgprjZgBN5bczS/JklPBDg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/core": "30.5.2",
        "@jest/test-result": "30.5.2",
        "@jest/types": "30.5.1",
        "chalk": "^4.1.2",
        "exit-x": "^0.2.2",
        "import-local": "^3.2.0",
        "jest-config": "30.5.2",
        "jest-util": "30.5.1",
        "jest-validate": "30.5.1",
        "yargs": "^17.7.2"
      },
      "bin": {
        "jest": "bin/jest.js"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "node-notifier": "^8.0.1 || ^9.0.0 || ^10.0.0"
      },
      "peerDependenciesMeta": {
        "node-notifier": {
          "optional": true
        }
      }
    },
    "node_modules/jest-cli/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-cli/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-cli/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-cli/node_modules/camelcase": {
      "version": "6.3.0",
      "resolved": "https://registry.npmjs.org/camelcase/-/camelcase-6.3.0.tgz",
      "integrity": "sha512-Gmy6FhYlCY7uOElZUSbxo2UCDH8owEk996gkbrpsgGtrJLM3J7jGxl9Ic7Qwwj4ivOE5AWZWRMecDdF7hqGjFA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-cli/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-cli/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-cli/node_modules/jest-validate": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-validate/-/jest-validate-30.5.1.tgz",
      "integrity": "sha512-i/buJ56wTpxihE93hQYNMfdOThS87+HGvLZzZJmU4xggPcdTYQq051iwALLCHp3q+SkCGH+EFejQZz5EbBSkkg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "@jest/types": "30.5.1",
        "camelcase": "^6.3.0",
        "chalk": "^4.1.2",
        "leven": "^3.1.0",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-config/-/jest-config-30.5.2.tgz",
      "integrity": "sha512-U6221OZekabePvGcGPf4raIBKMvYQWFHvhobDJRojOYaFMj2HaGytAdknjDhYc6JTz2fdHW9+6k0wWUDaNeOFQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@jest/get-type": "30.5.0",
        "@jest/pattern": "30.5.0",
        "@jest/test-sequencer": "30.5.2",
        "@jest/types": "30.5.1",
        "babel-jest": "30.5.2",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "deepmerge": "^4.3.1",
        "glob": "^13.0.6",
        "graceful-fs": "^4.2.11",
        "jest-circus": "30.5.2",
        "jest-docblock": "30.5.0",
        "jest-environment-node": "30.5.2",
        "jest-regex-util": "30.5.0",
        "jest-resolve": "30.5.1",
        "jest-runner": "30.5.2",
        "jest-util": "30.5.1",
        "jest-validate": "30.5.1",
        "parse-json": "^5.2.0",
        "pretty-format": "30.5.1",
        "slash": "^3.0.0",
        "strip-json-comments": "^3.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "@types/node": "*",
        "esbuild-register": ">=3.4.0",
        "ts-node": ">=9.0.0"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "esbuild-register": {
          "optional": true
        },
        "ts-node": {
          "optional": true
        }
      }
    },
    "node_modules/jest-config/node_modules/@jest/environment": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-30.5.2.tgz",
      "integrity": "sha512-nwFPOUMbmsjNNRCpnJpB9HbSZu4C07wDDds++5j+j1MezzPLxMPDdbdUVjr2o4RULDOValnDd70taPFI1EtxAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/@jest/fake-timers": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-30.5.2.tgz",
      "integrity": "sha512-GKk0h0tKT5SpDPxDhPg3r9mm5s8/YCBzVNMOGdRiQXwUiMsjU10mVPlMaQstH6/cu50vOb8N9oQUMETHuwwxKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@sinonjs/fake-timers": "^15.4.0",
        "@types/node": "*",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/@jest/transform": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/transform/-/transform-30.5.2.tgz",
      "integrity": "sha512-LBGwmaE886C41jDZ65eqR1YbXM7642MK3ZhTowZd5+xDlrDLuf4ePuDdDmVSvcr8NTVJ3MqxLkMbUCzuigUaoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@jest/types": "30.5.1",
        "@jridgewell/trace-mapping": "^0.3.31",
        "babel-plugin-istanbul": "^8.0.0",
        "chalk": "^4.1.2",
        "convert-source-map": "^2.0.0",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "pirates": "^4.0.7",
        "slash": "^3.0.0",
        "write-file-atomic": "^5.0.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-config/node_modules/@sinonjs/fake-timers": {
      "version": "15.5.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-15.5.0.tgz",
      "integrity": "sha512-i7HpIYIsUmdSTQbtBjs2b3VqMgDsVDWfzVPV3MuUrXVqJNZmzFB8YJeM9SPms2bGg5zg7HvKH31sPS1WoLLRFg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@sinonjs/commons": "^3.0.1"
      }
    },
    "node_modules/jest-config/node_modules/babel-jest": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/babel-jest/-/babel-jest-30.5.2.tgz",
      "integrity": "sha512-ES8WeJ2fNWPEDunyAtUfJ12nHyaWUloCHdkfK2oW5uSoQSUmjNKdWiGaXJITJwvFEWoD/evHEg/QoCXAvLaQqQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/transform": "30.5.2",
        "@types/babel__core": "^7.20.5",
        "babel-plugin-istanbul": "^8.0.0",
        "babel-preset-jest": "30.5.0",
        "chalk": "^4.1.2",
        "graceful-fs": "^4.2.11",
        "slash": "^3.0.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.11.0 || ^8.0.0-0"
      }
    },
    "node_modules/jest-config/node_modules/babel-jest/node_modules/babel-preset-jest": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/babel-preset-jest/-/babel-preset-jest-30.5.0.tgz",
      "integrity": "sha512-ZGPn5ClP4lBDpuOK8W1yQIOy359HmbnZv3suucAlIe+SEE9yDsxV4S2PjSbH2Vc97U+WmzYD7vw3kr8NsQ/i6w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "babel-plugin-jest-hoist": "30.5.0",
        "babel-preset-current-node-syntax": "^1.2.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.11.0 || ^8.0.0-beta.1 || ^8.0.0"
      }
    },
    "node_modules/jest-config/node_modules/babel-plugin-istanbul": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-istanbul/-/babel-plugin-istanbul-8.0.0.tgz",
      "integrity": "sha512-18wCskrN3DgbuBmp1gr7LBGT8xdz5xhQQqFvFhVxbkl8VBCrMKQ2YtqBWtUal1Zrc1HTuX0011+Brjw78TCFkg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "workspaces": [
        "test/babel-8"
      ],
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.0.0",
        "@istanbuljs/load-nyc-config": "^1.0.0",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-instrument": "^6.0.2",
        "test-exclude": "^7.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-config/node_modules/babel-plugin-jest-hoist": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-jest-hoist/-/babel-plugin-jest-hoist-30.5.0.tgz",
      "integrity": "sha512-gtGo1B+u14jrZQv6TdSWIWkTqclboo7Qn+dFAGUOIuXLFuJKAdg3U5MIWzZnW4vfUb4dX9skmAMiby86e/SF4A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/babel__core": "^7.20.5"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-config/node_modules/brace-expansion": {
      "version": "2.1.8",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-2.1.8.tgz",
      "integrity": "sha512-BnlDzDYQoplTsZSvPi86CNzmbcb07X8ufR8fk1zivaiEJlXJkiq1MQyDCVmlWcsWbj6aWXqHnrwwevbrm/Saig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0"
      }
    },
    "node_modules/jest-config/node_modules/camelcase": {
      "version": "6.3.0",
      "resolved": "https://registry.npmjs.org/camelcase/-/camelcase-6.3.0.tgz",
      "integrity": "sha512-Gmy6FhYlCY7uOElZUSbxo2UCDH8owEk996gkbrpsgGtrJLM3J7jGxl9Ic7Qwwj4ivOE5AWZWRMecDdF7hqGjFA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-config/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-config/node_modules/glob": {
      "version": "13.0.7",
      "resolved": "https://registry.npmjs.org/glob/-/glob-13.0.7.tgz",
      "integrity": "sha512-wfsFgXQ8A3SEI9XGf7Nl3Y9l7ffSrGh7SUCT7vU/2CzYPep9kjxAn1S40F9OPKxAMGCVl7HtNlJhrCJUeUq83g==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "minimatch": "^10.2.2",
        "minipass": "^7.1.3",
        "path-scurry": "^2.0.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-config/node_modules/istanbul-lib-instrument": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/istanbul-lib-instrument/-/istanbul-lib-instrument-6.0.3.tgz",
      "integrity": "sha512-Vtgk7L/R2JHyyGW07spoFlB8/lpjiOLTjMdms6AFMraYt3BaJauod/NGrfnVG/y4Ix1JEuMRPDPEj2ua+zz1/Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@babel/core": "^7.23.9",
        "@babel/parser": "^7.23.9",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-coverage": "^3.2.0",
        "semver": "^7.5.4"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-config/node_modules/jest-environment-node": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-environment-node/-/jest-environment-node-30.5.2.tgz",
      "integrity": "sha512-Ciz4KgTGIbojxSKpuFImgWJj5EyqfE8xMq9NxWmOXnQywHHS03H9Mv+vaCB29J5pr3JBrY27WbRV18rBdjh8Dg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/environment": "30.5.2",
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1",
        "jest-validate": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/jest-validate": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-validate/-/jest-validate-30.5.1.tgz",
      "integrity": "sha512-i/buJ56wTpxihE93hQYNMfdOThS87+HGvLZzZJmU4xggPcdTYQq051iwALLCHp3q+SkCGH+EFejQZz5EbBSkkg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "@jest/types": "30.5.1",
        "camelcase": "^6.3.0",
        "chalk": "^4.1.2",
        "leven": "^3.1.0",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-config/node_modules/lru-cache": {
      "version": "11.6.0",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-11.6.0.tgz",
      "integrity": "sha512-YkzBl7mf6lJnQyG73hQg/cP4ScPVne3glI5MWlBRdHawpugolNHSQE6hQQ98JhSLldiMpC0JC38DUgZsKqXrDQ==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/jest-config/node_modules/path-scurry": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/path-scurry/-/path-scurry-2.0.2.tgz",
      "integrity": "sha512-3O/iVVsJAPsOnpwWIeD+d6z/7PmqApyQePUtCndjatj/9I5LylHvt5qluFaBT3I5h3r1ejfR056c+FCv+NnNXg==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^11.0.0",
        "minipass": "^7.1.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-config/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-config/node_modules/signal-exit": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-4.1.0.tgz",
      "integrity": "sha512-bzyZ1e88w9O1iNJbKnOlvYTrWPDl46O1bG0D3XInv+9tkPrxrN8jUUTiFlDkkmKWgn1M6CfIA13SuGqOa9Korw==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-config/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/jest-config/node_modules/test-exclude": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/test-exclude/-/test-exclude-7.0.2.tgz",
      "integrity": "sha512-u9E6A+ZDYdp7a4WnarkXPZOx8Ilz46+kby6p1yZ8zsGTz9gYa6FIS7lj2oezzNKmtdyyJNNmmXDppga5GB7kSw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "@istanbuljs/schema": "^0.1.2",
        "glob": "^10.4.1",
        "minimatch": "^10.2.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-config/node_modules/test-exclude/node_modules/glob": {
      "version": "10.5.0",
      "resolved": "https://registry.npmjs.org/glob/-/glob-10.5.0.tgz",
      "integrity": "sha512-DfXN8DfhJ7NH3Oe7cFmu3NCu1wKbkReJ8TorzSAFbSKrlNaQSKfIzqYqVY8zlbs2NLBbWpRiU52GX2PbaBVNkg==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "foreground-child": "^3.1.0",
        "jackspeak": "^3.1.2",
        "minimatch": "^9.0.4",
        "minipass": "^7.1.2",
        "package-json-from-dist": "^1.0.0",
        "path-scurry": "^1.11.1"
      },
      "bin": {
        "glob": "dist/esm/bin.mjs"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-config/node_modules/test-exclude/node_modules/glob/node_modules/minimatch": {
      "version": "9.0.9",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-9.0.9.tgz",
      "integrity": "sha512-OBwBN9AL4dqmETlpS2zasx+vTeWclWzkblfZk7KTA5j3jeOONz/tRCnZomUyvNg83wL5Zv9Ss6HMJXAgL8R2Yg==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^2.0.2"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-config/node_modules/test-exclude/node_modules/lru-cache": {
      "version": "10.4.3",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-10.4.3.tgz",
      "integrity": "sha512-JNAzZcXrCt42VGLuYz0zfAzDfAvJWW6AfYlDBQyDV5DClI2m5sAmK+OIO7s59XfsRsWHp02jAJrRadPRGTt6SQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/jest-config/node_modules/test-exclude/node_modules/path-scurry": {
      "version": "1.11.1",
      "resolved": "https://registry.npmjs.org/path-scurry/-/path-scurry-1.11.1.tgz",
      "integrity": "sha512-Xa4Nw17FS9ApQFJ9umLiJS4orGjm7ZzwUrwamcGQuHSzDyth9boKDaycYdDcZDuqYATXw4HFXgaqWTctW/v1HA==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^10.2.0",
        "minipass": "^5.0.0 || ^6.0.2 || ^7.0.0"
      },
      "engines": {
        "node": ">=16 || 14 >=14.18"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-config/node_modules/write-file-atomic": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/write-file-atomic/-/write-file-atomic-5.0.1.tgz",
      "integrity": "sha512-+QU2zd6OTD8XWIJCbffaiQeH9U73qIqafo1x6V1snCWYGJf6cVE0cDR4D8xRzcEnfI21IFrUPzPGtcPf8AC+Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "imurmurhash": "^0.1.4",
        "signal-exit": "^4.0.1"
      },
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/jest-diff": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-diff/-/jest-diff-30.5.2.tgz",
      "integrity": "sha512-rBtHnI6BWTiWj3lM7fOLVfChx7R9B0u9VV3PRHawKs79x6ZjW1QoSrKenaigNGWlvhtoi2BqvDbABDie+Os3xQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/diff-sequences": "30.5.0",
        "@jest/get-type": "30.5.0",
        "chalk": "^4.1.2",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-docblock": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-docblock/-/jest-docblock-30.5.0.tgz",
      "integrity": "sha512-NwDqcxtoZi33RhuW+zJS/RVA3rmheQ8BnwpYZuc/Eruaz6seQb7+aoCeDZu/3X7W2XmD8DbSo9Pn72DbKsBFYw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "detect-newline": "^3.1.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-each": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-each/-/jest-each-30.5.2.tgz",
      "integrity": "sha512-GRrW+7fmmgmkvyfEBqc1QFdWnF1Ex5yG6Y6AWL4TTxnkWlKIT98dsKh3P3UuWm6v4XsQwVE6DEzXIPMzWJ3ZbA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "@jest/types": "30.5.1",
        "chalk": "^4.1.2",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-each/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-each/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-each/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-each/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-each/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-each/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-environment-jsdom": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-environment-jsdom/-/jest-environment-jsdom-30.5.2.tgz",
      "integrity": "sha512-6NOZjEP+WNi4WXjbxb/1ROnfaMxn6Dhqu6uSC22o0H28z+uppejs/jZ9KCVoLepqqoCjcNZujtzQqC9jSV15jg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/environment": "30.5.2",
        "@jest/environment-jsdom-abstract": "30.5.2",
        "@types/jsdom": "^21.1.7",
        "jsdom": "^26.1.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "canvas": "^3.0.0"
      },
      "peerDependenciesMeta": {
        "canvas": {
          "optional": true
        }
      }
    },
    "node_modules/jest-environment-jsdom/node_modules/@jest/environment": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-30.5.2.tgz",
      "integrity": "sha512-nwFPOUMbmsjNNRCpnJpB9HbSZu4C07wDDds++5j+j1MezzPLxMPDdbdUVjr2o4RULDOValnDd70taPFI1EtxAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-environment-jsdom/node_modules/@jest/fake-timers": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-30.5.2.tgz",
      "integrity": "sha512-GKk0h0tKT5SpDPxDhPg3r9mm5s8/YCBzVNMOGdRiQXwUiMsjU10mVPlMaQstH6/cu50vOb8N9oQUMETHuwwxKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@sinonjs/fake-timers": "^15.4.0",
        "@types/node": "*",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-environment-jsdom/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-environment-jsdom/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-environment-jsdom/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-environment-jsdom/node_modules/@sinonjs/fake-timers": {
      "version": "15.5.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-15.5.0.tgz",
      "integrity": "sha512-i7HpIYIsUmdSTQbtBjs2b3VqMgDsVDWfzVPV3MuUrXVqJNZmzFB8YJeM9SPms2bGg5zg7HvKH31sPS1WoLLRFg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@sinonjs/commons": "^3.0.1"
      }
    },
    "node_modules/jest-environment-jsdom/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-environment-jsdom/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-environment-node": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-environment-node/-/jest-environment-node-29.7.0.tgz",
      "integrity": "sha512-DOSwCRqXirTOyheM+4d5YZOrWcdu0LNZ87ewUoywbcb2XR4wKgqiG8vNeYwhjFMbEkfju7wx2GYH0P2gevGvFw==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/environment": "^29.7.0",
        "@jest/fake-timers": "^29.7.0",
        "@jest/types": "^29.6.3",
        "@types/node": "*",
        "jest-mock": "^29.7.0",
        "jest-util": "^29.7.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/jest-environment-node/node_modules/jest-mock": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-mock/-/jest-mock-29.7.0.tgz",
      "integrity": "sha512-ITOMZn+UkYS4ZFh83xYAOzWStloNzJFO2s8DWrE4lhtGD+AorgnbkiKERe4wQVBydIGPx059g6riW5Btp6Llnw==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/types": "^29.6.3",
        "@types/node": "*",
        "jest-util": "^29.7.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/jest-expo": {
      "version": "58.0.17",
      "resolved": "https://registry.npmjs.org/jest-expo/-/jest-expo-58.0.17.tgz",
      "integrity": "sha512-E9KhzXY5IcnlQIge9h5DR0gVIjm7fdTGhVob/BSWtSfuz4UetAiE2iCnOeY5+uxvbpZg3QVbPCL14rfbZI7www==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/create-cache-key-function": "^30.0.0",
        "@jest/globals": "^30.0.0",
        "babel-jest": "^30.0.0",
        "jest-environment-jsdom": "^30.0.0",
        "jest-environment-node": "^30.0.0",
        "jest-mock": "^30.0.0",
        "jest-snapshot": "^30.0.0",
        "jest-watch-select-projects": "^2.0.0",
        "jest-watch-typeahead": "^3.0.1",
        "json5": "^2.2.3",
        "lodash": "^4.18.1",
        "server-only": "^0.0.1",
        "stacktrace-js": "^2.0.2",
        "test-renderer": "1.3.0"
      },
      "bin": {
        "jest": "bin/jest.js"
      },
      "peerDependencies": {
        "@react-native/jest-preset": "^0.88.2",
        "expo": "*",
        "jest": "^29.0.0 || ^30.0.0",
        "react-native": "*",
        "react-server-dom-webpack": "~19.0.4 || ~19.1.5 || ~19.2.4 || ~19.3.0"
      },
      "peerDependenciesMeta": {
        "expo": {
          "optional": true
        },
        "react-server-dom-webpack": {
          "optional": true
        }
      }
    },
    "node_modules/jest-expo/node_modules/@jest/create-cache-key-function": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/create-cache-key-function/-/create-cache-key-function-30.5.1.tgz",
      "integrity": "sha512-5qkif//qhlbt54255O/M2JtUZNlnefOzE12bi7FlApOIYO4pqrZcAwhNCfP4jOGFubez8uoLgY9czWFjYY57ow==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/@jest/environment": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-30.5.2.tgz",
      "integrity": "sha512-nwFPOUMbmsjNNRCpnJpB9HbSZu4C07wDDds++5j+j1MezzPLxMPDdbdUVjr2o4RULDOValnDd70taPFI1EtxAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/@jest/fake-timers": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-30.5.2.tgz",
      "integrity": "sha512-GKk0h0tKT5SpDPxDhPg3r9mm5s8/YCBzVNMOGdRiQXwUiMsjU10mVPlMaQstH6/cu50vOb8N9oQUMETHuwwxKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@sinonjs/fake-timers": "^15.4.0",
        "@types/node": "*",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/@jest/transform": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/transform/-/transform-30.5.2.tgz",
      "integrity": "sha512-LBGwmaE886C41jDZ65eqR1YbXM7642MK3ZhTowZd5+xDlrDLuf4ePuDdDmVSvcr8NTVJ3MqxLkMbUCzuigUaoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@jest/types": "30.5.1",
        "@jridgewell/trace-mapping": "^0.3.31",
        "babel-plugin-istanbul": "^8.0.0",
        "chalk": "^4.1.2",
        "convert-source-map": "^2.0.0",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "pirates": "^4.0.7",
        "slash": "^3.0.0",
        "write-file-atomic": "^5.0.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-expo/node_modules/@sinonjs/fake-timers": {
      "version": "15.5.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-15.5.0.tgz",
      "integrity": "sha512-i7HpIYIsUmdSTQbtBjs2b3VqMgDsVDWfzVPV3MuUrXVqJNZmzFB8YJeM9SPms2bGg5zg7HvKH31sPS1WoLLRFg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@sinonjs/commons": "^3.0.1"
      }
    },
    "node_modules/jest-expo/node_modules/@types/react-reconciler": {
      "version": "0.33.1",
      "resolved": "https://registry.npmjs.org/@types/react-reconciler/-/react-reconciler-0.33.1.tgz",
      "integrity": "sha512-0kF59ji2mKuHUd5wytHSpmORybMYVerJvq0K10pz9ZFoOlJ3e+w1LBjLshWpCrokeyQOioRodNbO4PH4ddvRfg==",
      "dev": true,
      "license": "MIT",
      "peerDependencies": {
        "@types/react": "*"
      }
    },
    "node_modules/jest-expo/node_modules/ansi-escapes": {
      "version": "7.3.0",
      "resolved": "https://registry.npmjs.org/ansi-escapes/-/ansi-escapes-7.3.0.tgz",
      "integrity": "sha512-BvU8nYgGQBxcmMuEeUEmNTvrMVjJNSH7RgW24vXexN4Ven6qCvy4TntnvlnwnMLTVlcRQQdbRY8NKnaIoeWDNg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "environment": "^1.0.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-expo/node_modules/ansi-regex": {
      "version": "6.6.0",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-6.6.0.tgz",
      "integrity": "sha512-XZ5apbzreCbXSKwPjJstu8R0zOi247w3XYwWxtwBXgpZrCyc1Ka7p9/xY0A9/diMewmHbEKz+FIraWaEWjlN5g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-regex?sponsor=1"
      }
    },
    "node_modules/jest-expo/node_modules/babel-jest": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/babel-jest/-/babel-jest-30.5.2.tgz",
      "integrity": "sha512-ES8WeJ2fNWPEDunyAtUfJ12nHyaWUloCHdkfK2oW5uSoQSUmjNKdWiGaXJITJwvFEWoD/evHEg/QoCXAvLaQqQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/transform": "30.5.2",
        "@types/babel__core": "^7.20.5",
        "babel-plugin-istanbul": "^8.0.0",
        "babel-preset-jest": "30.5.0",
        "chalk": "^4.1.2",
        "graceful-fs": "^4.2.11",
        "slash": "^3.0.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.11.0 || ^8.0.0-0"
      }
    },
    "node_modules/jest-expo/node_modules/babel-jest/node_modules/babel-preset-jest": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/babel-preset-jest/-/babel-preset-jest-30.5.0.tgz",
      "integrity": "sha512-ZGPn5ClP4lBDpuOK8W1yQIOy359HmbnZv3suucAlIe+SEE9yDsxV4S2PjSbH2Vc97U+WmzYD7vw3kr8NsQ/i6w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "babel-plugin-jest-hoist": "30.5.0",
        "babel-preset-current-node-syntax": "^1.2.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.11.0 || ^8.0.0-beta.1 || ^8.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/babel-plugin-istanbul": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-istanbul/-/babel-plugin-istanbul-8.0.0.tgz",
      "integrity": "sha512-18wCskrN3DgbuBmp1gr7LBGT8xdz5xhQQqFvFhVxbkl8VBCrMKQ2YtqBWtUal1Zrc1HTuX0011+Brjw78TCFkg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "workspaces": [
        "test/babel-8"
      ],
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.0.0",
        "@istanbuljs/load-nyc-config": "^1.0.0",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-instrument": "^6.0.2",
        "test-exclude": "^7.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-expo/node_modules/babel-plugin-jest-hoist": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-jest-hoist/-/babel-plugin-jest-hoist-30.5.0.tgz",
      "integrity": "sha512-gtGo1B+u14jrZQv6TdSWIWkTqclboo7Qn+dFAGUOIuXLFuJKAdg3U5MIWzZnW4vfUb4dX9skmAMiby86e/SF4A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/babel__core": "^7.20.5"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-expo/node_modules/brace-expansion": {
      "version": "2.1.8",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-2.1.8.tgz",
      "integrity": "sha512-BnlDzDYQoplTsZSvPi86CNzmbcb07X8ufR8fk1zivaiEJlXJkiq1MQyDCVmlWcsWbj6aWXqHnrwwevbrm/Saig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/camelcase": {
      "version": "6.3.0",
      "resolved": "https://registry.npmjs.org/camelcase/-/camelcase-6.3.0.tgz",
      "integrity": "sha512-Gmy6FhYlCY7uOElZUSbxo2UCDH8owEk996gkbrpsgGtrJLM3J7jGxl9Ic7Qwwj4ivOE5AWZWRMecDdF7hqGjFA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-expo/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-expo/node_modules/glob": {
      "version": "10.5.0",
      "resolved": "https://registry.npmjs.org/glob/-/glob-10.5.0.tgz",
      "integrity": "sha512-DfXN8DfhJ7NH3Oe7cFmu3NCu1wKbkReJ8TorzSAFbSKrlNaQSKfIzqYqVY8zlbs2NLBbWpRiU52GX2PbaBVNkg==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "foreground-child": "^3.1.0",
        "jackspeak": "^3.1.2",
        "minimatch": "^9.0.4",
        "minipass": "^7.1.2",
        "package-json-from-dist": "^1.0.0",
        "path-scurry": "^1.11.1"
      },
      "bin": {
        "glob": "dist/esm/bin.mjs"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-expo/node_modules/glob/node_modules/minimatch": {
      "version": "9.0.9",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-9.0.9.tgz",
      "integrity": "sha512-OBwBN9AL4dqmETlpS2zasx+vTeWclWzkblfZk7KTA5j3jeOONz/tRCnZomUyvNg83wL5Zv9Ss6HMJXAgL8R2Yg==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^2.0.2"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-expo/node_modules/istanbul-lib-instrument": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/istanbul-lib-instrument/-/istanbul-lib-instrument-6.0.3.tgz",
      "integrity": "sha512-Vtgk7L/R2JHyyGW07spoFlB8/lpjiOLTjMdms6AFMraYt3BaJauod/NGrfnVG/y4Ix1JEuMRPDPEj2ua+zz1/Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@babel/core": "^7.23.9",
        "@babel/parser": "^7.23.9",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-coverage": "^3.2.0",
        "semver": "^7.5.4"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-expo/node_modules/jest-environment-node": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-environment-node/-/jest-environment-node-30.5.2.tgz",
      "integrity": "sha512-Ciz4KgTGIbojxSKpuFImgWJj5EyqfE8xMq9NxWmOXnQywHHS03H9Mv+vaCB29J5pr3JBrY27WbRV18rBdjh8Dg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/environment": "30.5.2",
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1",
        "jest-validate": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/jest-validate": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-validate/-/jest-validate-30.5.1.tgz",
      "integrity": "sha512-i/buJ56wTpxihE93hQYNMfdOThS87+HGvLZzZJmU4xggPcdTYQq051iwALLCHp3q+SkCGH+EFejQZz5EbBSkkg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "@jest/types": "30.5.1",
        "camelcase": "^6.3.0",
        "chalk": "^4.1.2",
        "leven": "^3.1.0",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/jest-watch-typeahead": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/jest-watch-typeahead/-/jest-watch-typeahead-3.0.1.tgz",
      "integrity": "sha512-SFmHcvdueTswZlVhPCWfLXMazvwZlA2UZTrcE7MC3NwEVeWvEcOx6HUe+igMbnmA6qowuBSW4in8iC6J2EYsgQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-escapes": "^7.0.0",
        "chalk": "^5.2.0",
        "jest-regex-util": "^30.0.0",
        "jest-watcher": "^30.0.0",
        "slash": "^5.0.0",
        "string-length": "^6.0.0",
        "strip-ansi": "^7.0.1"
      },
      "engines": {
        "node": ">=18.0.0"
      },
      "peerDependencies": {
        "jest": "^30.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/jest-watch-typeahead/node_modules/chalk": {
      "version": "5.6.2",
      "resolved": "https://registry.npmjs.org/chalk/-/chalk-5.6.2.tgz",
      "integrity": "sha512-7NzBL0rN6fMUW+f7A6Io4h40qQlG+xGmtMxfbnH/K7TAtt8JQWVQK+6g0UXKMeVJoyV5EkkNsErQ8pVD3bLHbA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^12.17.0 || ^14.13 || >=16.0.0"
      },
      "funding": {
        "url": "https://github.com/chalk/chalk?sponsor=1"
      }
    },
    "node_modules/jest-expo/node_modules/jest-watch-typeahead/node_modules/slash": {
      "version": "5.1.0",
      "resolved": "https://registry.npmjs.org/slash/-/slash-5.1.0.tgz",
      "integrity": "sha512-ZA6oR3T/pEyuqwMgAKT0/hAv8oAXckzbkmR0UkUosQ+Mc4RxGoJkRmwHgHufaenlyAgE1Mxgpdcrf75y6XcnDg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=14.16"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-expo/node_modules/jest-watch-typeahead/node_modules/string-length": {
      "version": "6.0.0",
      "resolved": "https://registry.npmjs.org/string-length/-/string-length-6.0.0.tgz",
      "integrity": "sha512-1U361pxZHEQ+FeSjzqRpV+cu2vTzYeWeafXFLykiFlv4Vc0n3njgU8HrMbyik5uwm77naWMuVG8fhEF+Ovb1Kg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "strip-ansi": "^7.1.0"
      },
      "engines": {
        "node": ">=16"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-expo/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-expo/node_modules/signal-exit": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-4.1.0.tgz",
      "integrity": "sha512-bzyZ1e88w9O1iNJbKnOlvYTrWPDl46O1bG0D3XInv+9tkPrxrN8jUUTiFlDkkmKWgn1M6CfIA13SuGqOa9Korw==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-expo/node_modules/strip-ansi": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-7.2.0.tgz",
      "integrity": "sha512-yDPMNjp4WyfYBkHnjIRLfca1i6KMyGCtsVgoKe/z1+6vukgaENdgGBZt+ZmKPc4gavvEZ5OgHfHdrazhgNyG7w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^6.2.2"
      },
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/chalk/strip-ansi?sponsor=1"
      }
    },
    "node_modules/jest-expo/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/jest-expo/node_modules/test-exclude": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/test-exclude/-/test-exclude-7.0.2.tgz",
      "integrity": "sha512-u9E6A+ZDYdp7a4WnarkXPZOx8Ilz46+kby6p1yZ8zsGTz9gYa6FIS7lj2oezzNKmtdyyJNNmmXDppga5GB7kSw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "@istanbuljs/schema": "^0.1.2",
        "glob": "^10.4.1",
        "minimatch": "^10.2.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-expo/node_modules/test-renderer": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/test-renderer/-/test-renderer-1.3.0.tgz",
      "integrity": "sha512-DXyHv7JrVmDc5dKpfVHFhJ0Evo/EFY3TqlNt8CR65ua3SCsI09K/mQDJmYUOnZz36GANYqjp0ApeRER/mOxktQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/react-reconciler": "~0.33.0",
        "react-reconciler": "~0.34.0"
      },
      "peerDependencies": {
        "react": "^19.0.0"
      }
    },
    "node_modules/jest-expo/node_modules/write-file-atomic": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/write-file-atomic/-/write-file-atomic-5.0.1.tgz",
      "integrity": "sha512-+QU2zd6OTD8XWIJCbffaiQeH9U73qIqafo1x6V1snCWYGJf6cVE0cDR4D8xRzcEnfI21IFrUPzPGtcPf8AC+Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "imurmurhash": "^0.1.4",
        "signal-exit": "^4.0.1"
      },
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/jest-get-type": {
      "version": "29.6.3",
      "resolved": "https://registry.npmjs.org/jest-get-type/-/jest-get-type-29.6.3.tgz",
      "integrity": "sha512-zrteXnqYxfQh7l5FHyL38jL39di8H8rHoecLH3JNxH3BwOrBsNeabdap5e0I23lD4HHI8W5VFBZqG4Eaq5LNcw==",
      "license": "MIT",
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/jest-haste-map": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-29.7.0.tgz",
      "integrity": "sha512-fP8u2pyfqx0K1rGn1R9pyE0/KTn+G7PxktWidOBTqFPLYX0b9ksaMFkhK5vrS3DVun09pckLdlx90QthlW7AmA==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@jest/types": "^29.6.3",
        "@types/graceful-fs": "^4.1.3",
        "@types/node": "*",
        "anymatch": "^3.0.3",
        "fb-watchman": "^2.0.0",
        "graceful-fs": "^4.2.9",
        "jest-regex-util": "^29.6.3",
        "jest-util": "^29.7.0",
        "jest-worker": "^29.7.0",
        "micromatch": "^4.0.4",
        "walker": "^1.0.8"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      },
      "optionalDependencies": {
        "fsevents": "^2.3.2"
      }
    },
    "node_modules/jest-leak-detector": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-leak-detector/-/jest-leak-detector-30.5.1.tgz",
      "integrity": "sha512-gt4GT2aWgEoCNTcBe4rqS74xTIUJxi+UD9SNSu9aOk5LmTEd6fS5KSTmAKAfitCCktQHNN+upUuL6EkBfFbMDQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-matcher-utils": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-matcher-utils/-/jest-matcher-utils-30.5.2.tgz",
      "integrity": "sha512-lFkB365PTIHOhPzwrb9T6gvlDnPpOZ7/c3ewOKKB7bzztqjVrtlyRL2MkyfJXpyY2u2SKw001JKrTx14fBUFcQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "chalk": "^4.1.2",
        "jest-diff": "30.5.2",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-message-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-message-util/-/jest-message-util-30.5.1.tgz",
      "integrity": "sha512-UdQlLdd9wL/Ys7xRErckqwD6wPlSZYueosSWuHc1r2ztGLwlgPvtSJq2+BPEgaEY13WLvfFbmhTj8pba0Sd1jg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.27.1",
        "@jest/types": "30.5.1",
        "@types/stack-utils": "^2.0.3",
        "chalk": "^4.1.2",
        "graceful-fs": "^4.2.11",
        "jest-util": "30.5.1",
        "picomatch": "^4.0.3",
        "pretty-format": "30.5.1",
        "slash": "^3.0.0",
        "stack-utils": "^2.0.6"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-message-util/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-message-util/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-message-util/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-message-util/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-message-util/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-mock": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-mock/-/jest-mock-30.5.2.tgz",
      "integrity": "sha512-KTHb37Fhj8xY8qPFvTFaFJHcdsumQp+ExsUlgoX232Agmc706gagBs53+CYvulV7MVQo9AgXOUxsqzzVBoJlrA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/expect-utils": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-mock/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-mock/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-mock/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-mock/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-mock/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-regex-util": {
      "version": "29.6.3",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-29.6.3.tgz",
      "integrity": "sha512-KJJBsRCyyLNWCNBOvZyRDnAIfUiRJ8v+hOBQYGn8gDyF3UegwiP4gwRR3/SDa42g1YbVycTidUF3rKjyLFDWbg==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/jest-resolve": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-resolve/-/jest-resolve-30.5.1.tgz",
      "integrity": "sha512-wprhLejRtwN6h8ZgaqC0eYjGJ1uMdGPT/+b3eFncbG4NWuuP9QL+vWwRinu9waw7hkOLcpMJGVJAMgBwsPssMQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "chalk": "^4.1.2",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-util": "30.5.1",
        "jest-validate": "30.5.1",
        "slash": "^3.0.0",
        "unrs-resolver": "^1.12.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve-dependencies": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-resolve-dependencies/-/jest-resolve-dependencies-30.5.2.tgz",
      "integrity": "sha512-GMI0DP5enX9Z2qW2zFy1bOkrCfWAOPRJQ7qHt0pdfrxBPsgWxglMPrRSK2TX/wRWYxcPRSLFg3Z88qPOzHx7FQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "jest-regex-util": "30.5.0",
        "jest-snapshot": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve-dependencies/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-resolve/node_modules/camelcase": {
      "version": "6.3.0",
      "resolved": "https://registry.npmjs.org/camelcase/-/camelcase-6.3.0.tgz",
      "integrity": "sha512-Gmy6FhYlCY7uOElZUSbxo2UCDH8owEk996gkbrpsgGtrJLM3J7jGxl9Ic7Qwwj4ivOE5AWZWRMecDdF7hqGjFA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-resolve/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-resolve/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve/node_modules/jest-validate": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-validate/-/jest-validate-30.5.1.tgz",
      "integrity": "sha512-i/buJ56wTpxihE93hQYNMfdOThS87+HGvLZzZJmU4xggPcdTYQq051iwALLCHp3q+SkCGH+EFejQZz5EbBSkkg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "@jest/types": "30.5.1",
        "camelcase": "^6.3.0",
        "chalk": "^4.1.2",
        "leven": "^3.1.0",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-resolve/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/jest-runner": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-runner/-/jest-runner-30.5.2.tgz",
      "integrity": "sha512-/B6px7hiiNhVSRwuv9AGn0nawYvwsHeQZ3ItTd5Gp2diFd0EOKaWVeWqcbw3L88vx1GfpCKjQkxWItZCTl11Rw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/console": "30.5.2",
        "@jest/environment": "30.5.2",
        "@jest/source-map": "30.5.2",
        "@jest/test-result": "30.5.2",
        "@jest/transform": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "emittery": "^0.13.1",
        "exit-x": "^0.2.2",
        "graceful-fs": "^4.2.11",
        "jest-docblock": "30.5.0",
        "jest-environment-node": "30.5.2",
        "jest-haste-map": "30.5.1",
        "jest-leak-detector": "30.5.1",
        "jest-message-util": "30.5.1",
        "jest-resolve": "30.5.1",
        "jest-runtime": "30.5.2",
        "jest-util": "30.5.1",
        "jest-watcher": "30.5.2",
        "jest-worker": "30.5.1",
        "p-limit": "^3.1.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/@jest/environment": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-30.5.2.tgz",
      "integrity": "sha512-nwFPOUMbmsjNNRCpnJpB9HbSZu4C07wDDds++5j+j1MezzPLxMPDdbdUVjr2o4RULDOValnDd70taPFI1EtxAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/@jest/fake-timers": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-30.5.2.tgz",
      "integrity": "sha512-GKk0h0tKT5SpDPxDhPg3r9mm5s8/YCBzVNMOGdRiQXwUiMsjU10mVPlMaQstH6/cu50vOb8N9oQUMETHuwwxKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@sinonjs/fake-timers": "^15.4.0",
        "@types/node": "*",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/@jest/transform": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/transform/-/transform-30.5.2.tgz",
      "integrity": "sha512-LBGwmaE886C41jDZ65eqR1YbXM7642MK3ZhTowZd5+xDlrDLuf4ePuDdDmVSvcr8NTVJ3MqxLkMbUCzuigUaoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@jest/types": "30.5.1",
        "@jridgewell/trace-mapping": "^0.3.31",
        "babel-plugin-istanbul": "^8.0.0",
        "chalk": "^4.1.2",
        "convert-source-map": "^2.0.0",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "pirates": "^4.0.7",
        "slash": "^3.0.0",
        "write-file-atomic": "^5.0.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-runner/node_modules/@sinonjs/fake-timers": {
      "version": "15.5.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-15.5.0.tgz",
      "integrity": "sha512-i7HpIYIsUmdSTQbtBjs2b3VqMgDsVDWfzVPV3MuUrXVqJNZmzFB8YJeM9SPms2bGg5zg7HvKH31sPS1WoLLRFg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@sinonjs/commons": "^3.0.1"
      }
    },
    "node_modules/jest-runner/node_modules/babel-plugin-istanbul": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-istanbul/-/babel-plugin-istanbul-8.0.0.tgz",
      "integrity": "sha512-18wCskrN3DgbuBmp1gr7LBGT8xdz5xhQQqFvFhVxbkl8VBCrMKQ2YtqBWtUal1Zrc1HTuX0011+Brjw78TCFkg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "workspaces": [
        "test/babel-8"
      ],
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.0.0",
        "@istanbuljs/load-nyc-config": "^1.0.0",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-instrument": "^6.0.2",
        "test-exclude": "^7.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-runner/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-runner/node_modules/brace-expansion": {
      "version": "2.1.8",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-2.1.8.tgz",
      "integrity": "sha512-BnlDzDYQoplTsZSvPi86CNzmbcb07X8ufR8fk1zivaiEJlXJkiq1MQyDCVmlWcsWbj6aWXqHnrwwevbrm/Saig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/camelcase": {
      "version": "6.3.0",
      "resolved": "https://registry.npmjs.org/camelcase/-/camelcase-6.3.0.tgz",
      "integrity": "sha512-Gmy6FhYlCY7uOElZUSbxo2UCDH8owEk996gkbrpsgGtrJLM3J7jGxl9Ic7Qwwj4ivOE5AWZWRMecDdF7hqGjFA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-runner/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-runner/node_modules/glob": {
      "version": "10.5.0",
      "resolved": "https://registry.npmjs.org/glob/-/glob-10.5.0.tgz",
      "integrity": "sha512-DfXN8DfhJ7NH3Oe7cFmu3NCu1wKbkReJ8TorzSAFbSKrlNaQSKfIzqYqVY8zlbs2NLBbWpRiU52GX2PbaBVNkg==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "foreground-child": "^3.1.0",
        "jackspeak": "^3.1.2",
        "minimatch": "^9.0.4",
        "minipass": "^7.1.2",
        "package-json-from-dist": "^1.0.0",
        "path-scurry": "^1.11.1"
      },
      "bin": {
        "glob": "dist/esm/bin.mjs"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runner/node_modules/glob/node_modules/minimatch": {
      "version": "9.0.9",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-9.0.9.tgz",
      "integrity": "sha512-OBwBN9AL4dqmETlpS2zasx+vTeWclWzkblfZk7KTA5j3jeOONz/tRCnZomUyvNg83wL5Zv9Ss6HMJXAgL8R2Yg==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^2.0.2"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runner/node_modules/istanbul-lib-instrument": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/istanbul-lib-instrument/-/istanbul-lib-instrument-6.0.3.tgz",
      "integrity": "sha512-Vtgk7L/R2JHyyGW07spoFlB8/lpjiOLTjMdms6AFMraYt3BaJauod/NGrfnVG/y4Ix1JEuMRPDPEj2ua+zz1/Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@babel/core": "^7.23.9",
        "@babel/parser": "^7.23.9",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-coverage": "^3.2.0",
        "semver": "^7.5.4"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-runner/node_modules/jest-environment-node": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-environment-node/-/jest-environment-node-30.5.2.tgz",
      "integrity": "sha512-Ciz4KgTGIbojxSKpuFImgWJj5EyqfE8xMq9NxWmOXnQywHHS03H9Mv+vaCB29J5pr3JBrY27WbRV18rBdjh8Dg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/environment": "30.5.2",
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1",
        "jest-validate": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/jest-validate": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-validate/-/jest-validate-30.5.1.tgz",
      "integrity": "sha512-i/buJ56wTpxihE93hQYNMfdOThS87+HGvLZzZJmU4xggPcdTYQq051iwALLCHp3q+SkCGH+EFejQZz5EbBSkkg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/get-type": "30.5.0",
        "@jest/types": "30.5.1",
        "camelcase": "^6.3.0",
        "chalk": "^4.1.2",
        "leven": "^3.1.0",
        "pretty-format": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runner/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-runner/node_modules/signal-exit": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-4.1.0.tgz",
      "integrity": "sha512-bzyZ1e88w9O1iNJbKnOlvYTrWPDl46O1bG0D3XInv+9tkPrxrN8jUUTiFlDkkmKWgn1M6CfIA13SuGqOa9Korw==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runner/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/jest-runner/node_modules/test-exclude": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/test-exclude/-/test-exclude-7.0.2.tgz",
      "integrity": "sha512-u9E6A+ZDYdp7a4WnarkXPZOx8Ilz46+kby6p1yZ8zsGTz9gYa6FIS7lj2oezzNKmtdyyJNNmmXDppga5GB7kSw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "@istanbuljs/schema": "^0.1.2",
        "glob": "^10.4.1",
        "minimatch": "^10.2.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-runner/node_modules/write-file-atomic": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/write-file-atomic/-/write-file-atomic-5.0.1.tgz",
      "integrity": "sha512-+QU2zd6OTD8XWIJCbffaiQeH9U73qIqafo1x6V1snCWYGJf6cVE0cDR4D8xRzcEnfI21IFrUPzPGtcPf8AC+Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "imurmurhash": "^0.1.4",
        "signal-exit": "^4.0.1"
      },
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/jest-runtime": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-runtime/-/jest-runtime-30.5.2.tgz",
      "integrity": "sha512-0paUAHBlheai10A3XSy9Xh+YBG0IROy+/qzcDPzQ/nbbXrznQzeWy5qniICWK6d3W3scaRQCVAbXdcK0ibBq4w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/environment": "30.5.2",
        "@jest/fake-timers": "30.5.2",
        "@jest/globals": "30.5.2",
        "@jest/source-map": "30.5.2",
        "@jest/test-result": "30.5.2",
        "@jest/transform": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "cjs-module-lexer": "^2.2.0",
        "collect-v8-coverage": "^1.0.2",
        "es-module-lexer": "^2.1.0",
        "glob": "^13.0.6",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-regex-util": "30.5.0",
        "jest-resolve": "30.5.1",
        "jest-snapshot": "30.5.2",
        "jest-util": "30.5.1",
        "slash": "^3.0.0",
        "strip-bom": "^4.0.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/@jest/environment": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/environment/-/environment-30.5.2.tgz",
      "integrity": "sha512-nwFPOUMbmsjNNRCpnJpB9HbSZu4C07wDDds++5j+j1MezzPLxMPDdbdUVjr2o4RULDOValnDd70taPFI1EtxAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/fake-timers": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "jest-mock": "30.5.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/@jest/fake-timers": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/fake-timers/-/fake-timers-30.5.2.tgz",
      "integrity": "sha512-GKk0h0tKT5SpDPxDhPg3r9mm5s8/YCBzVNMOGdRiQXwUiMsjU10mVPlMaQstH6/cu50vOb8N9oQUMETHuwwxKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@sinonjs/fake-timers": "^15.4.0",
        "@types/node": "*",
        "jest-message-util": "30.5.1",
        "jest-mock": "30.5.2",
        "jest-util": "30.5.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/@jest/transform": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/transform/-/transform-30.5.2.tgz",
      "integrity": "sha512-LBGwmaE886C41jDZ65eqR1YbXM7642MK3ZhTowZd5+xDlrDLuf4ePuDdDmVSvcr8NTVJ3MqxLkMbUCzuigUaoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@jest/types": "30.5.1",
        "@jridgewell/trace-mapping": "^0.3.31",
        "babel-plugin-istanbul": "^8.0.0",
        "chalk": "^4.1.2",
        "convert-source-map": "^2.0.0",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "pirates": "^4.0.7",
        "slash": "^3.0.0",
        "write-file-atomic": "^5.0.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-runtime/node_modules/@sinonjs/fake-timers": {
      "version": "15.5.0",
      "resolved": "https://registry.npmjs.org/@sinonjs/fake-timers/-/fake-timers-15.5.0.tgz",
      "integrity": "sha512-i7HpIYIsUmdSTQbtBjs2b3VqMgDsVDWfzVPV3MuUrXVqJNZmzFB8YJeM9SPms2bGg5zg7HvKH31sPS1WoLLRFg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@sinonjs/commons": "^3.0.1"
      }
    },
    "node_modules/jest-runtime/node_modules/babel-plugin-istanbul": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-istanbul/-/babel-plugin-istanbul-8.0.0.tgz",
      "integrity": "sha512-18wCskrN3DgbuBmp1gr7LBGT8xdz5xhQQqFvFhVxbkl8VBCrMKQ2YtqBWtUal1Zrc1HTuX0011+Brjw78TCFkg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "workspaces": [
        "test/babel-8"
      ],
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.0.0",
        "@istanbuljs/load-nyc-config": "^1.0.0",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-instrument": "^6.0.2",
        "test-exclude": "^7.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-runtime/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-runtime/node_modules/brace-expansion": {
      "version": "2.1.8",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-2.1.8.tgz",
      "integrity": "sha512-BnlDzDYQoplTsZSvPi86CNzmbcb07X8ufR8fk1zivaiEJlXJkiq1MQyDCVmlWcsWbj6aWXqHnrwwevbrm/Saig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-runtime/node_modules/glob": {
      "version": "13.0.7",
      "resolved": "https://registry.npmjs.org/glob/-/glob-13.0.7.tgz",
      "integrity": "sha512-wfsFgXQ8A3SEI9XGf7Nl3Y9l7ffSrGh7SUCT7vU/2CzYPep9kjxAn1S40F9OPKxAMGCVl7HtNlJhrCJUeUq83g==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "minimatch": "^10.2.2",
        "minipass": "^7.1.3",
        "path-scurry": "^2.0.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runtime/node_modules/istanbul-lib-instrument": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/istanbul-lib-instrument/-/istanbul-lib-instrument-6.0.3.tgz",
      "integrity": "sha512-Vtgk7L/R2JHyyGW07spoFlB8/lpjiOLTjMdms6AFMraYt3BaJauod/NGrfnVG/y4Ix1JEuMRPDPEj2ua+zz1/Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@babel/core": "^7.23.9",
        "@babel/parser": "^7.23.9",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-coverage": "^3.2.0",
        "semver": "^7.5.4"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-runtime/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-runtime/node_modules/lru-cache": {
      "version": "11.6.0",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-11.6.0.tgz",
      "integrity": "sha512-YkzBl7mf6lJnQyG73hQg/cP4ScPVne3glI5MWlBRdHawpugolNHSQE6hQQ98JhSLldiMpC0JC38DUgZsKqXrDQ==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/jest-runtime/node_modules/path-scurry": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/path-scurry/-/path-scurry-2.0.2.tgz",
      "integrity": "sha512-3O/iVVsJAPsOnpwWIeD+d6z/7PmqApyQePUtCndjatj/9I5LylHvt5qluFaBT3I5h3r1ejfR056c+FCv+NnNXg==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^11.0.0",
        "minipass": "^7.1.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runtime/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-runtime/node_modules/signal-exit": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-4.1.0.tgz",
      "integrity": "sha512-bzyZ1e88w9O1iNJbKnOlvYTrWPDl46O1bG0D3XInv+9tkPrxrN8jUUTiFlDkkmKWgn1M6CfIA13SuGqOa9Korw==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runtime/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/jest-runtime/node_modules/test-exclude": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/test-exclude/-/test-exclude-7.0.2.tgz",
      "integrity": "sha512-u9E6A+ZDYdp7a4WnarkXPZOx8Ilz46+kby6p1yZ8zsGTz9gYa6FIS7lj2oezzNKmtdyyJNNmmXDppga5GB7kSw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "@istanbuljs/schema": "^0.1.2",
        "glob": "^10.4.1",
        "minimatch": "^10.2.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-runtime/node_modules/test-exclude/node_modules/glob": {
      "version": "10.5.0",
      "resolved": "https://registry.npmjs.org/glob/-/glob-10.5.0.tgz",
      "integrity": "sha512-DfXN8DfhJ7NH3Oe7cFmu3NCu1wKbkReJ8TorzSAFbSKrlNaQSKfIzqYqVY8zlbs2NLBbWpRiU52GX2PbaBVNkg==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "foreground-child": "^3.1.0",
        "jackspeak": "^3.1.2",
        "minimatch": "^9.0.4",
        "minipass": "^7.1.2",
        "package-json-from-dist": "^1.0.0",
        "path-scurry": "^1.11.1"
      },
      "bin": {
        "glob": "dist/esm/bin.mjs"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runtime/node_modules/test-exclude/node_modules/glob/node_modules/minimatch": {
      "version": "9.0.9",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-9.0.9.tgz",
      "integrity": "sha512-OBwBN9AL4dqmETlpS2zasx+vTeWclWzkblfZk7KTA5j3jeOONz/tRCnZomUyvNg83wL5Zv9Ss6HMJXAgL8R2Yg==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^2.0.2"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runtime/node_modules/test-exclude/node_modules/lru-cache": {
      "version": "10.4.3",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-10.4.3.tgz",
      "integrity": "sha512-JNAzZcXrCt42VGLuYz0zfAzDfAvJWW6AfYlDBQyDV5DClI2m5sAmK+OIO7s59XfsRsWHp02jAJrRadPRGTt6SQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/jest-runtime/node_modules/test-exclude/node_modules/path-scurry": {
      "version": "1.11.1",
      "resolved": "https://registry.npmjs.org/path-scurry/-/path-scurry-1.11.1.tgz",
      "integrity": "sha512-Xa4Nw17FS9ApQFJ9umLiJS4orGjm7ZzwUrwamcGQuHSzDyth9boKDaycYdDcZDuqYATXw4HFXgaqWTctW/v1HA==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^10.2.0",
        "minipass": "^5.0.0 || ^6.0.2 || ^7.0.0"
      },
      "engines": {
        "node": ">=16 || 14 >=14.18"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-runtime/node_modules/write-file-atomic": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/write-file-atomic/-/write-file-atomic-5.0.1.tgz",
      "integrity": "sha512-+QU2zd6OTD8XWIJCbffaiQeH9U73qIqafo1x6V1snCWYGJf6cVE0cDR4D8xRzcEnfI21IFrUPzPGtcPf8AC+Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "imurmurhash": "^0.1.4",
        "signal-exit": "^4.0.1"
      },
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/jest-snapshot": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-snapshot/-/jest-snapshot-30.5.2.tgz",
      "integrity": "sha512-jKIdes25AnAH73dOCi2qE6J6vHJ6L2vyBS11M89kT50DVJcLTf2AOjvcc+2vVaN8lUbY5v2R83aqXo3Ro9fqYA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@babel/generator": "^7.27.5",
        "@babel/plugin-syntax-jsx": "^7.27.1",
        "@babel/plugin-syntax-typescript": "^7.27.1",
        "@babel/types": "^7.27.3",
        "@jest/expect-utils": "30.5.2",
        "@jest/get-type": "30.5.0",
        "@jest/snapshot-utils": "30.5.1",
        "@jest/transform": "30.5.2",
        "@jest/types": "30.5.1",
        "babel-preset-current-node-syntax": "^1.2.0",
        "chalk": "^4.1.2",
        "expect": "30.5.2",
        "graceful-fs": "^4.2.11",
        "jest-diff": "30.5.2",
        "jest-matcher-utils": "30.5.2",
        "jest-message-util": "30.5.1",
        "jest-util": "30.5.1",
        "pretty-format": "30.5.1",
        "semver": "^7.7.2",
        "synckit": "^0.11.8"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/@jest/transform": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/@jest/transform/-/transform-30.5.2.tgz",
      "integrity": "sha512-LBGwmaE886C41jDZ65eqR1YbXM7642MK3ZhTowZd5+xDlrDLuf4ePuDdDmVSvcr8NTVJ3MqxLkMbUCzuigUaoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.27.4",
        "@jest/types": "30.5.1",
        "@jridgewell/trace-mapping": "^0.3.31",
        "babel-plugin-istanbul": "^8.0.0",
        "chalk": "^4.1.2",
        "convert-source-map": "^2.0.0",
        "fast-json-stable-stringify": "^2.1.0",
        "graceful-fs": "^4.2.11",
        "jest-haste-map": "30.5.1",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "pirates": "^4.0.7",
        "slash": "^3.0.0",
        "write-file-atomic": "^5.0.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-snapshot/node_modules/babel-plugin-istanbul": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/babel-plugin-istanbul/-/babel-plugin-istanbul-8.0.0.tgz",
      "integrity": "sha512-18wCskrN3DgbuBmp1gr7LBGT8xdz5xhQQqFvFhVxbkl8VBCrMKQ2YtqBWtUal1Zrc1HTuX0011+Brjw78TCFkg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "workspaces": [
        "test/babel-8"
      ],
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.0.0",
        "@istanbuljs/load-nyc-config": "^1.0.0",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-instrument": "^6.0.2",
        "test-exclude": "^7.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-snapshot/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-snapshot/node_modules/brace-expansion": {
      "version": "2.1.8",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-2.1.8.tgz",
      "integrity": "sha512-BnlDzDYQoplTsZSvPi86CNzmbcb07X8ufR8fk1zivaiEJlXJkiq1MQyDCVmlWcsWbj6aWXqHnrwwevbrm/Saig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^1.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-snapshot/node_modules/glob": {
      "version": "10.5.0",
      "resolved": "https://registry.npmjs.org/glob/-/glob-10.5.0.tgz",
      "integrity": "sha512-DfXN8DfhJ7NH3Oe7cFmu3NCu1wKbkReJ8TorzSAFbSKrlNaQSKfIzqYqVY8zlbs2NLBbWpRiU52GX2PbaBVNkg==",
      "deprecated": "Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "foreground-child": "^3.1.0",
        "jackspeak": "^3.1.2",
        "minimatch": "^9.0.4",
        "minipass": "^7.1.2",
        "package-json-from-dist": "^1.0.0",
        "path-scurry": "^1.11.1"
      },
      "bin": {
        "glob": "dist/esm/bin.mjs"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-snapshot/node_modules/glob/node_modules/minimatch": {
      "version": "9.0.9",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-9.0.9.tgz",
      "integrity": "sha512-OBwBN9AL4dqmETlpS2zasx+vTeWclWzkblfZk7KTA5j3jeOONz/tRCnZomUyvNg83wL5Zv9Ss6HMJXAgL8R2Yg==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "brace-expansion": "^2.0.2"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-snapshot/node_modules/istanbul-lib-instrument": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/istanbul-lib-instrument/-/istanbul-lib-instrument-6.0.3.tgz",
      "integrity": "sha512-Vtgk7L/R2JHyyGW07spoFlB8/lpjiOLTjMdms6AFMraYt3BaJauod/NGrfnVG/y4Ix1JEuMRPDPEj2ua+zz1/Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@babel/core": "^7.23.9",
        "@babel/parser": "^7.23.9",
        "@istanbuljs/schema": "^0.1.3",
        "istanbul-lib-coverage": "^3.2.0",
        "semver": "^7.5.4"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-snapshot/node_modules/jest-haste-map": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-haste-map/-/jest-haste-map-30.5.1.tgz",
      "integrity": "sha512-VIFgt67jW480YDxKfEv9IYQKrFpYt7bOCMn3VsnjK7AK9qo7p6acpnA1DHwsVOULE3dTaYew/6JaTD/d0VDHoQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@parcel/watcher": "^2.6.0",
        "@types/node": "*",
        "anymatch": "^3.1.3",
        "fb-watchman": "^2.0.2",
        "fdir": "^6.5.0",
        "graceful-fs": "^4.2.11",
        "jest-regex-util": "30.5.0",
        "jest-util": "30.5.1",
        "jest-worker": "30.5.1",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/jest-regex-util": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/jest-regex-util/-/jest-regex-util-30.5.0.tgz",
      "integrity": "sha512-Mg0WK7A6xRHLSA1udJ8y9f3lM0uUhFTBnLKzwPmqB9AylvpleJ6BLemR8K9dK27DY+cesDryoA7yLZCAHsPG1A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/jest-worker": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-30.5.1.tgz",
      "integrity": "sha512-Cbxh5v7AoLuFRmFJSM4/aHdQ68rjXvUWr716EE0Dh3I7T+T/3FgFKhOERGXHcU2Meftq9+9zxPM3TSNyI9D+HA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "@ungap/structured-clone": "^1.3.0",
        "jest-util": "30.5.1",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.1.1"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-snapshot/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jest-snapshot/node_modules/signal-exit": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-4.1.0.tgz",
      "integrity": "sha512-bzyZ1e88w9O1iNJbKnOlvYTrWPDl46O1bG0D3XInv+9tkPrxrN8jUUTiFlDkkmKWgn1M6CfIA13SuGqOa9Korw==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/jest-snapshot/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/jest-snapshot/node_modules/test-exclude": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/test-exclude/-/test-exclude-7.0.2.tgz",
      "integrity": "sha512-u9E6A+ZDYdp7a4WnarkXPZOx8Ilz46+kby6p1yZ8zsGTz9gYa6FIS7lj2oezzNKmtdyyJNNmmXDppga5GB7kSw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "@istanbuljs/schema": "^0.1.2",
        "glob": "^10.4.1",
        "minimatch": "^10.2.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/jest-snapshot/node_modules/write-file-atomic": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/write-file-atomic/-/write-file-atomic-5.0.1.tgz",
      "integrity": "sha512-+QU2zd6OTD8XWIJCbffaiQeH9U73qIqafo1x6V1snCWYGJf6cVE0cDR4D8xRzcEnfI21IFrUPzPGtcPf8AC+Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "imurmurhash": "^0.1.4",
        "signal-exit": "^4.0.1"
      },
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/jest-util": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-29.7.0.tgz",
      "integrity": "sha512-z6EbKajIpqGKU56y5KBUgy1dt1ihhQJgWzUlZHArA/+X2ad7Cb5iF+AK1EWVL/Bo7Rz9uurpqw6SiBCefUbCGA==",
      "license": "MIT",
      "dependencies": {
        "@jest/types": "^29.6.3",
        "@types/node": "*",
        "chalk": "^4.0.0",
        "ci-info": "^3.2.0",
        "graceful-fs": "^4.2.9",
        "picomatch": "^2.2.3"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/jest-util/node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "license": "MIT",
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/jest-validate": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-validate/-/jest-validate-29.7.0.tgz",
      "integrity": "sha512-ZB7wHqaRGVw/9hST/OuFUReG7M8vKeq0/J2egIGLdvjHCmYqGARhzXmtgi+gVeZ5uXFF219aOc3Ls2yLg27tkw==",
      "license": "MIT",
      "dependencies": {
        "@jest/types": "^29.6.3",
        "camelcase": "^6.2.0",
        "chalk": "^4.0.0",
        "jest-get-type": "^29.6.3",
        "leven": "^3.1.0",
        "pretty-format": "^29.7.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/jest-validate/node_modules/ansi-styles": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-5.2.0.tgz",
      "integrity": "sha512-Cxwpt2SfTzTtXcfOlzGEee8O+c+MmUgGrNiBcXnuWxuFJHe6a5Hz7qwhwe5OgaSYI0IJvkLqWX1ASG+cJOkEiA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/jest-validate/node_modules/camelcase": {
      "version": "6.3.0",
      "resolved": "https://registry.npmjs.org/camelcase/-/camelcase-6.3.0.tgz",
      "integrity": "sha512-Gmy6FhYlCY7uOElZUSbxo2UCDH8owEk996gkbrpsgGtrJLM3J7jGxl9Ic7Qwwj4ivOE5AWZWRMecDdF7hqGjFA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jest-validate/node_modules/pretty-format": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/pretty-format/-/pretty-format-29.7.0.tgz",
      "integrity": "sha512-Pdlw/oPxN+aXdmM9R00JVC9WVFoCLTKJvDVLgmJ+qAffBMxsV85l/Lu7sNx4zSzPyoL2euImuEwHhOXdEgNFZQ==",
      "license": "MIT",
      "dependencies": {
        "@jest/schemas": "^29.6.3",
        "ansi-styles": "^5.0.0",
        "react-is": "^18.0.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/jest-validate/node_modules/react-is": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-18.3.1.tgz",
      "integrity": "sha512-/LLMVyas0ljjAtoYiPqYiL8VWXzUUdThrmU5+n20DZv+a+ClRoevUzw5JxU+Ieh5/c87ytoTBV9G1FiKfNJdmg==",
      "license": "MIT"
    },
    "node_modules/jest-watch-select-projects": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/jest-watch-select-projects/-/jest-watch-select-projects-2.0.0.tgz",
      "integrity": "sha512-j00nW4dXc2NiCW6znXgFLF9g8PJ0zP25cpQ1xRro/HU2GBfZQFZD0SoXnAlaoKkIY4MlfTMkKGbNXFpvCdjl1w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-escapes": "^4.3.0",
        "chalk": "^3.0.0",
        "prompts": "^2.2.1"
      }
    },
    "node_modules/jest-watch-select-projects/node_modules/chalk": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/chalk/-/chalk-3.0.0.tgz",
      "integrity": "sha512-4D3B6Wf41KOYRFdszmDqMCGq5VV/uMAB273JILmO+3jAlh8X4qDtdtgCR3fxtbLEMzSx22QdhnDcJvu2u1fVwg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.1.0",
        "supports-color": "^7.1.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-watcher": {
      "version": "30.5.2",
      "resolved": "https://registry.npmjs.org/jest-watcher/-/jest-watcher-30.5.2.tgz",
      "integrity": "sha512-rqRgg4R11GA9m1UsEZwQeixHsgZReCn6TOHAHtIH33yXrIvoX0OGPA20Yzzjkz7X40fZvcRSxEpQppYPcWzmcQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/test-result": "30.5.2",
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "ansi-escapes": "^4.3.2",
        "chalk": "^4.1.2",
        "emittery": "^0.13.1",
        "jest-util": "30.5.1",
        "string-length": "^4.0.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-watcher/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-watcher/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-watcher/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jest-watcher/node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/jest-watcher/node_modules/jest-util": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/jest-util/-/jest-util-30.5.1.tgz",
      "integrity": "sha512-yKuxmNy2rSbTXw+3SIPanJo+nV4/BS1p26v44IYBFMsswSQySfMMcPHErnOncda7i9HEz0q605rIhSTBVgrZTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/types": "30.5.1",
        "@types/node": "*",
        "chalk": "^4.1.2",
        "ci-info": "^4.2.0",
        "graceful-fs": "^4.2.11",
        "picomatch": "^4.0.3"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest-worker": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/jest-worker/-/jest-worker-29.7.0.tgz",
      "integrity": "sha512-eIz2msL/EzL9UFTFFx7jBTkeZfku0yUAyZZZmJ93H2TYEiroIx2PQjEXcwYtYl8zXCxb+PAmA2hLIt/6ZEkPHw==",
      "license": "MIT",
      "dependencies": {
        "@types/node": "*",
        "jest-util": "^29.7.0",
        "merge-stream": "^2.0.0",
        "supports-color": "^8.0.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/jest-worker/node_modules/supports-color": {
      "version": "8.1.1",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-8.1.1.tgz",
      "integrity": "sha512-MpUEN2OodtUzxvKQl72cUF7RQ5EiHsGvSsVG0ia9c5RbWGL2CI4C7EpPS8UTBIplnlzZiNuV56w+FuNxy3ty2Q==",
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/jest/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest/node_modules/@jest/types": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/@jest/types/-/types-30.5.1.tgz",
      "integrity": "sha512-LvVYn83nnXPl+Rg98nvcFgjx6nRMTArhSn6RAX/w3ELn54S8A42TYZvsCMdGUqTM8S0wyXbtlQdU6Hi6dykj9g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/pattern": "30.5.0",
        "@jest/schemas": "30.5.0",
        "@types/istanbul-lib-coverage": "^2.0.6",
        "@types/istanbul-reports": "^3.0.4",
        "@types/node": "*",
        "@types/yargs": "^17.0.33",
        "chalk": "^4.1.2"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/jest/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jimp-compact": {
      "version": "0.16.1",
      "resolved": "https://registry.npmjs.org/jimp-compact/-/jimp-compact-0.16.1.tgz",
      "integrity": "sha512-dZ6Ra7u1G8c4Letq/B5EzAxj4tLFHL+cGtdpR+PVm4yzPDj+lCk+AbivWt1eOM+ikzkowtyV7qSqX6qr3t71Ww==",
      "license": "MIT"
    },
    "node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "license": "MIT"
    },
    "node_modules/js-yaml": {
      "version": "3.15.3",
      "resolved": "https://registry.npmjs.org/js-yaml/-/js-yaml-3.15.3.tgz",
      "integrity": "sha512-QsPdBRWuIiRWy9ig+QjZEKaDTc89F1q8fvfiT2ZKPEm0iZbIxsL3zeivFQY0qyGNIartbFz2UEm8RGgMU5mVBQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "argparse": "^1.0.7",
        "esprima": "^4.0.0"
      },
      "bin": {
        "js-yaml": "bin/js-yaml.js"
      }
    },
    "node_modules/jsc-safe-url": {
      "version": "0.2.4",
      "resolved": "https://registry.npmjs.org/jsc-safe-url/-/jsc-safe-url-0.2.4.tgz",
      "integrity": "sha512-0wM3YBWtYePOjfyXQH5MWQ8H7sdk5EXSwZvmSLKk2RboVQ2Bu239jycHDz5J/8Blf3K0Qnoy2b6xD+z10MFB+Q==",
      "license": "0BSD"
    },
    "node_modules/jsdom": {
      "version": "26.1.0",
      "resolved": "https://registry.npmjs.org/jsdom/-/jsdom-26.1.0.tgz",
      "integrity": "sha512-Cvc9WUhxSMEo4McES3P7oK3QaXldCfNWp7pl2NNeiIFlCoLr3kfq9kb1fxftiwk1FLV7CvpvDfonxtzUDeSOPg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "cssstyle": "^4.2.1",
        "data-urls": "^5.0.0",
        "decimal.js": "^10.5.0",
        "html-encoding-sniffer": "^4.0.0",
        "http-proxy-agent": "^7.0.2",
        "https-proxy-agent": "^7.0.6",
        "is-potential-custom-element-name": "^1.0.1",
        "nwsapi": "^2.2.16",
        "parse5": "^7.2.1",
        "rrweb-cssom": "^0.8.0",
        "saxes": "^6.0.0",
        "symbol-tree": "^3.2.4",
        "tough-cookie": "^5.1.1",
        "w3c-xmlserializer": "^5.0.0",
        "webidl-conversions": "^7.0.0",
        "whatwg-encoding": "^3.1.1",
        "whatwg-mimetype": "^4.0.0",
        "whatwg-url": "^14.1.1",
        "ws": "^8.18.0",
        "xml-name-validator": "^5.0.0"
      },
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "canvas": "^3.0.0"
      },
      "peerDependenciesMeta": {
        "canvas": {
          "optional": true
        }
      }
    },
    "node_modules/jsesc": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/jsesc/-/jsesc-3.1.0.tgz",
      "integrity": "sha512-/sM3dO2FOzXjKQhJuo0Q173wf2KOo8t4I8vHy6lF9poUp7bKT0/NHE8fPX23PwfhnykfqnC2xRxOnVw5XuGIaA==",
      "license": "MIT",
      "bin": {
        "jsesc": "bin/jsesc"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/json-parse-even-better-errors": {
      "version": "2.3.1",
      "resolved": "https://registry.npmjs.org/json-parse-even-better-errors/-/json-parse-even-better-errors-2.3.1.tgz",
      "integrity": "sha512-xyFwyhro/JEof6Ghe2iz2NcXoj2sloNsWr/XsERDK/oiPCfaNhl5ONfp+jQdAZRQQ0IJWNzH9zIZF7li91kh2w==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/json5": {
      "version": "2.2.3",
      "resolved": "https://registry.npmjs.org/json5/-/json5-2.2.3.tgz",
      "integrity": "sha512-XmOWe7eyHYH14cLdVPoyg+GOH3rYX++KpzrylJwSW98t3Nk+U8XOl8FWKOgwtzdb8lXGf6zYwDUzeHMWfxasyg==",
      "license": "MIT",
      "bin": {
        "json5": "lib/cli.js"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/kleur": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/kleur/-/kleur-3.0.3.tgz",
      "integrity": "sha512-eTIzlVOSUR+JxdDFepEYcBMtZ9Qqdef+rnzWdRZuMbOywu5tO2w2N7rqjoANZ5k9vywhL6Br1VRjUIgTQx4E8w==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/lan-network": {
      "version": "0.2.1",
      "resolved": "https://registry.npmjs.org/lan-network/-/lan-network-0.2.1.tgz",
      "integrity": "sha512-ONPnazC96VKDntab9j9JKwIWhZ4ZUceB4A9Epu4Ssg0hYFmtHZSeQ+n15nIwTFmcBUKtExOer8WTJ4GF9MO64A==",
      "license": "MIT",
      "bin": {
        "lan-network": "dist/lan-network-cli.js"
      }
    },
    "node_modules/leven": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/leven/-/leven-3.1.0.tgz",
      "integrity": "sha512-qsda+H8jTaUaN/x5vzW2rzc+8Rw4TAQ/4KjB46IwK5VH+IlVeeeje/EoZRpiXvIqjFgK84QffqPztGI3VBLG1A==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/lightningcss": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss/-/lightningcss-1.33.0.tgz",
      "integrity": "sha512-WkUDrojuJs0xkgGf2udWxa3yGBRxPtxUkB79i6aCZLRgc7PM8fZe9TosfPDcvEpQZbuFASnHYmRLBLUbmLOIIA==",
      "license": "MPL-2.0",
      "dependencies": {
        "detect-libc": "^2.0.3"
      },
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      },
      "optionalDependencies": {
        "lightningcss-android-arm64": "1.33.0",
        "lightningcss-darwin-arm64": "1.33.0",
        "lightningcss-darwin-x64": "1.33.0",
        "lightningcss-freebsd-x64": "1.33.0",
        "lightningcss-linux-arm-gnueabihf": "1.33.0",
        "lightningcss-linux-arm64-gnu": "1.33.0",
        "lightningcss-linux-arm64-musl": "1.33.0",
        "lightningcss-linux-x64-gnu": "1.33.0",
        "lightningcss-linux-x64-musl": "1.33.0",
        "lightningcss-win32-arm64-msvc": "1.33.0",
        "lightningcss-win32-x64-msvc": "1.33.0"
      }
    },
    "node_modules/lightningcss-android-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-android-arm64/-/lightningcss-android-arm64-1.33.0.tgz",
      "integrity": "sha512-gEpRTalKdosp4Bb8qWtc2iOgE5SeIHlpS1up9bFq2wAyYhl1UdTObYiHe98zEM9SQvSoqQZ1IQD0JNpg3Ml5pg==",
      "cpu": [
        "arm64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-arm64/-/lightningcss-darwin-arm64-1.33.0.tgz",
      "integrity": "sha512-Sciaz8eenNTKn9b3t7+xr0ipTp9YxKQY4npwQ3mrRuL0BAVHBLyZxofhaKBAVtzmtRZ/zTyo0/to4B1uWG/Djg==",
      "cpu": [
        "arm64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-x64/-/lightningcss-darwin-x64-1.33.0.tgz",
      "integrity": "sha512-Z5UPAxzrjlWNNyGy6i65cJzzvgJ5D3T6wMvs+gWpY9d7qRhANrxqAp6LhxIgZhWEw18RfJTGcRxjuLIBr+m8XQ==",
      "cpu": [
        "x64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-freebsd-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-freebsd-x64/-/lightningcss-freebsd-x64-1.33.0.tgz",
      "integrity": "sha512-QQM/Ti/hQajJwCY+RiWuCZ9sdtI/XQk7nDK5vC8kkdwixezOlDgvDx7+RT+QjK6FcFT4MpsuoBnHIo/O3StRRg==",
      "cpu": [
        "x64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm-gnueabihf": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm-gnueabihf/-/lightningcss-linux-arm-gnueabihf-1.33.0.tgz",
      "integrity": "sha512-N7FVBe6iS24MlM6R/4RBTxGhQheZGs7tiQ9U32UtF75NzP5Q7xWPRqLBCKxlRQRk3rY1jCIPLzx7WzOhuUIRLQ==",
      "cpu": [
        "arm"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-gnu/-/lightningcss-linux-arm64-gnu-1.33.0.tgz",
      "integrity": "sha512-j2v/itmy4HlNxlc6voKXYgBqNi0Ng2LShg4z7GufpEgs05P+2suBVyi9I6YHq5uoVFx9ETin3eCEhLVyXGQnKg==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-musl/-/lightningcss-linux-arm64-musl-1.33.0.tgz",
      "integrity": "sha512-yiO5ROMuYQgXbC60yjZU5CYSFZGKXL0HFATXt9mHJn1+zW55oCtMI9NfcVhYLMFDL7gV7oBPon/EmMMGg2OvtQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-gnu/-/lightningcss-linux-x64-gnu-1.33.0.tgz",
      "integrity": "sha512-ar+Ju7LmcN0Jo4FpL4hpFybwNG9/3A/Br5KW2n2jyODg3MEZXaDYADdemoNS+BDNfMgKvylJLj4S5tyRActuAg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-musl/-/lightningcss-linux-x64-musl-1.33.0.tgz",
      "integrity": "sha512-RYiYbkokw0trfKqqzfF55lginwEPrD3OJDfTuJzFs1MK6iFnDenaz1fqLLtX4ITG3OktJQXOeTaw1awrBAlZPw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-arm64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-arm64-msvc/-/lightningcss-win32-arm64-msvc-1.33.0.tgz",
      "integrity": "sha512-1K+MPfLSFVpphzpdbfkhlWk6wBrTObBzS2T6db10PNOZgR9GoVsAWzwNyuhUYYbTp23j+4RrncfujZ4uAzXvwA==",
      "cpu": [
        "arm64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-x64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-x64-msvc/-/lightningcss-win32-x64-msvc-1.33.0.tgz",
      "integrity": "sha512-OlEICDx/Xl0FqSp4bry8zFnCvGpig3Gl4gCquvYwHuqJKEC1+n9NgDniFvqHGmMv1ZkqDJrDqKKSykTDX+ehuA==",
      "cpu": [
        "x64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lines-and-columns": {
      "version": "1.2.4",
      "resolved": "https://registry.npmjs.org/lines-and-columns/-/lines-and-columns-1.2.4.tgz",
      "integrity": "sha512-7ylylesZQ/PV29jhEDl3Ufjo6ZX7gCqJr5F7PKrqc93v7fzSymt1BpwEU8nAUXs8qzzvqhbjhK5QZg6Mt/HkBg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/locate-path": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/locate-path/-/locate-path-5.0.0.tgz",
      "integrity": "sha512-t7hw9pI+WvuwNJXwk5zVHpyhIqzg2qTlklJOf0mVxGSbe3Fp2VieZcduNYjaLDoy6p9uGpQEGWG87WpMKlNq8g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "p-locate": "^4.1.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/lodash": {
      "version": "4.18.1",
      "resolved": "https://registry.npmjs.org/lodash/-/lodash-4.18.1.tgz",
      "integrity": "sha512-dMInicTPVE8d1e5otfwmmjlxkZoUpiVLwyeTdUsi/Caj/gfzzblBcCE5sRHV/AsjuCmxWrte2TNGSYuCeCq+0Q==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/lodash.debounce": {
      "version": "4.0.8",
      "resolved": "https://registry.npmjs.org/lodash.debounce/-/lodash.debounce-4.0.8.tgz",
      "integrity": "sha512-FT1yDzDYEoYWhnSGnpE/4Kj1fLZkDFyqRb7fNt6FdYOSxlUWAtp42Eh6Wb0rGIv/m9Bgo7x4GhQbm5Ys4SG5ow==",
      "license": "MIT"
    },
    "node_modules/lodash.throttle": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/lodash.throttle/-/lodash.throttle-4.1.1.tgz",
      "integrity": "sha512-wIkUCfVKpVsWo3JSZlc+8MB5it+2AN5W8J7YVMST30UrvcQNZ1Okbj+rbVniijTWE6FGYy4XJq/rHkas8qJMLQ==",
      "license": "MIT"
    },
    "node_modules/log-symbols": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/log-symbols/-/log-symbols-2.2.0.tgz",
      "integrity": "sha512-VeIAFslyIerEJLXHziedo2basKbMKtTw3vfn5IzG0XTjhAVEJyNHnL2p7vc+wBDSdQuUpNw3M2u6xb9QsAY5Eg==",
      "license": "MIT",
      "dependencies": {
        "chalk": "^2.0.1"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/log-symbols/node_modules/ansi-styles": {
      "version": "3.2.1",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-3.2.1.tgz",
      "integrity": "sha512-VT0ZI6kZRdTh8YyJw3SMbYm/u+NqfsAxEpWO0Pf9sq8/e94WxxOpPKx9FR1FlyCtOVDNOQ+8ntlqFxiRc+r5qA==",
      "license": "MIT",
      "dependencies": {
        "color-convert": "^1.9.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/log-symbols/node_modules/chalk": {
      "version": "2.4.2",
      "resolved": "https://registry.npmjs.org/chalk/-/chalk-2.4.2.tgz",
      "integrity": "sha512-Mti+f9lpJNcwF4tWV8/OrTTtF1gZi+f8FqlyAdouralcFWFQWF2+NgCHShjkCb+IFBLq9buZwE1xckQU4peSuQ==",
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^3.2.1",
        "escape-string-regexp": "^1.0.5",
        "supports-color": "^5.3.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/log-symbols/node_modules/color-convert": {
      "version": "1.9.3",
      "resolved": "https://registry.npmjs.org/color-convert/-/color-convert-1.9.3.tgz",
      "integrity": "sha512-QfAUtd+vFdAtFQcC8CCyYt1fYWxSqAiK2cSD6zDB8N3cpsEBAvRxp9zOGg6G/SHHJYAT88/az/IuDGALsNVbGg==",
      "license": "MIT",
      "dependencies": {
        "color-name": "1.1.3"
      }
    },
    "node_modules/log-symbols/node_modules/color-name": {
      "version": "1.1.3",
      "resolved": "https://registry.npmjs.org/color-name/-/color-name-1.1.3.tgz",
      "integrity": "sha512-72fSenhMw2HZMTVHeCA9KCmpEIbzWiQsjN+BHcBbS9vr1mtt+vJjPdksIBNUmKAW8TFUDPJK5SUU3QhE9NEXDw==",
      "license": "MIT"
    },
    "node_modules/log-symbols/node_modules/escape-string-regexp": {
      "version": "1.0.5",
      "resolved": "https://registry.npmjs.org/escape-string-regexp/-/escape-string-regexp-1.0.5.tgz",
      "integrity": "sha512-vbRorB5FUQWvla16U8R/qgaFIya2qGzwDrNmCZuYKrbdSUMG6I1ZCGQRefkRVhuOkIGVne7BQ35DSfo1qvJqFg==",
      "license": "MIT",
      "engines": {
        "node": ">=0.8.0"
      }
    },
    "node_modules/log-symbols/node_modules/has-flag": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/has-flag/-/has-flag-3.0.0.tgz",
      "integrity": "sha512-sKJf1+ceQBr4SMkvQnBDNDtf4TXpVhVGateu0t918bl30FnbE2m4vNLX+VWe/dpjlb+HugGYzW7uQXH98HPEYw==",
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/log-symbols/node_modules/supports-color": {
      "version": "5.5.0",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-5.5.0.tgz",
      "integrity": "sha512-QjVjwdXIt408MIiAqCX4oUKsgU2EqAGzs2Ppkm4aQYbjm+ZEWEcW4SfFNTr4uMNZma0ey4f5lgLrkB0aX0QMow==",
      "license": "MIT",
      "dependencies": {
        "has-flag": "^3.0.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/loose-envify": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/loose-envify/-/loose-envify-1.4.0.tgz",
      "integrity": "sha512-lyuxPGr/Wfhrlem2CL/UcnUc1zcqKAImBDzukY7Y5F/yQiNdko6+fRLevlw1HgMySw7f611UIY408EtxRSoK3Q==",
      "license": "MIT",
      "dependencies": {
        "js-tokens": "^3.0.0 || ^4.0.0"
      },
      "bin": {
        "loose-envify": "cli.js"
      }
    },
    "node_modules/lru-cache": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-5.1.1.tgz",
      "integrity": "sha512-KpNARQA3Iwv+jTA0utUVVbrh+Jlrr1Fv0e56GGzAFOXN7dk/FviaDW8LHmK52DlcH4WP2n6gI8vN1aesBFgo9w==",
      "license": "ISC",
      "dependencies": {
        "yallist": "^3.0.2"
      }
    },
    "node_modules/lucide-react-native": {
      "version": "1.94.0",
      "resolved": "https://registry.npmjs.org/lucide-react-native/-/lucide-react-native-1.94.0.tgz",
      "integrity": "sha512-1ELiVzBKGsNOwIHQHo9VD7YcC6uQ+9NFHZKZ0Al9aEdDRy7B/x6oyZu4yVqBWo4s81E75e1pK6c3GyzZomW2Mw==",
      "license": "ISC",
      "peerDependencies": {
        "@types/react": "*",
        "react": "^16.5.1 || ^17.0.0 || ^18.0.0 || ^19.0.0",
        "react-native": "*",
        "react-native-svg": "^12.0.0 || ^13.0.0 || ^14.0.0 || ^15.0.0"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        }
      }
    },
    "node_modules/make-dir": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/make-dir/-/make-dir-4.0.0.tgz",
      "integrity": "sha512-hXdUTZYIVOt1Ex//jAQi+wTZZpUpwBj/0QsOzqegb3rGMMeJiSEu5xLHnYfBrRV4RH2+OCSOO95Is/7x1WJ4bw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "semver": "^7.5.3"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/make-dir/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/makeerror": {
      "version": "1.0.12",
      "resolved": "https://registry.npmjs.org/makeerror/-/makeerror-1.0.12.tgz",
      "integrity": "sha512-JmqCvUhmt43madlpFzG4BQzG2Z3m6tvQDNKdClZnO3VbIudJYmxsT0FNJMeiB2+JTSlTQTSbU8QdesVmwJcmLg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "peer": true,
      "dependencies": {
        "tmpl": "1.0.5"
      }
    },
    "node_modules/mdn-data": {
      "version": "2.0.14",
      "resolved": "https://registry.npmjs.org/mdn-data/-/mdn-data-2.0.14.tgz",
      "integrity": "sha512-dn6wd0uw5GsdswPFfsgMp5NSB0/aDe6fK94YJV/AJDYXL6HVLWBsxeq7js7Ad+mU2K9LAlwpk6kN2D5mwCPVow==",
      "license": "CC0-1.0"
    },
    "node_modules/memoize-one": {
      "version": "5.2.1",
      "resolved": "https://registry.npmjs.org/memoize-one/-/memoize-one-5.2.1.tgz",
      "integrity": "sha512-zYiwtZUcYyXKo/np96AGZAckk+FWWsUdJ3cHGGmld7+AhvcWmQyGCYUh1hc4Q/pkOhb65dQR/pqCyK0cOaHz4Q==",
      "license": "MIT"
    },
    "node_modules/merge-stream": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/merge-stream/-/merge-stream-2.0.0.tgz",
      "integrity": "sha512-abv/qOcuPfk3URPfDzmZU1LKmuw8kT+0nIHvKrKgFrwifol/doWcdA4ZqsWQ8ENrFKkd67Mfpo/LovbIUsbt3w==",
      "license": "MIT"
    },
    "node_modules/metro": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro/-/metro-0.88.2.tgz",
      "integrity": "sha512-50zgYtEdV4R9XSn5zbfM/BWrbtQLcpj6Bhp73duORlgJzHX3LDkNwQylFPV2XopZXzBOsT046vkcoPP9dJcEAA==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.0",
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/parser": "^7.29.9",
        "@babel/template": "^7.28.6",
        "@babel/traverse": "^7.29.10",
        "@babel/types": "^7.29.8",
        "@types/babel__core": "^7.1.14",
        "@types/babel__traverse": "^7.0.6",
        "@types/connect": "^3.4.35",
        "@types/ws": "^7.4.7",
        "@types/yargs": "^17.0.35",
        "accepts": "^2.0.0",
        "connect": "^3.6.5",
        "debug": "^4.4.0",
        "error-stack-parser": "^2.0.6",
        "flow-enums-runtime": "^0.0.6",
        "flow-parser": "0.340.0",
        "invariant": "^2.2.4",
        "jest-worker": "^29.7.0",
        "jsc-safe-url": "^0.2.2",
        "metro-babel-transformer": "0.88.2",
        "metro-cache": "0.88.2",
        "metro-cache-key": "0.88.2",
        "metro-config": "0.88.2",
        "metro-core": "0.88.2",
        "metro-file-map": "0.88.2",
        "metro-resolver": "0.88.2",
        "metro-runtime": "0.88.2",
        "metro-source-map": "0.88.2",
        "metro-symbolicate": "0.88.2",
        "metro-transform-plugins": "0.88.2",
        "metro-transform-worker": "0.88.2",
        "mime-types": "^3.0.1",
        "nullthrows": "^1.1.1",
        "serialize-error": "^2.1.0",
        "source-map": "^0.5.6",
        "throat": "^5.0.0",
        "ws": "^7.5.10",
        "yargs": "^17.6.2"
      },
      "bin": {
        "metro": "src/cli.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-babel-transformer": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-babel-transformer/-/metro-babel-transformer-0.88.2.tgz",
      "integrity": "sha512-Q5S8vRsdwpR35oAkcjxE2NZxXrYIBJPSKq7uptPn/YdG7iKD+QmN5rglFHr7dtGuRBEEimWya3uSuyULd+3nDg==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/types": "^7.29.8",
        "@types/babel__core": "^7.1.14",
        "flow-enums-runtime": "^0.0.6",
        "flow-parser": "0.340.0",
        "metro-cache-key": "0.88.2",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-babel-transformer/node_modules/flow-estree": {
      "version": "0.340.0",
      "resolved": "https://registry.npmjs.org/flow-estree/-/flow-estree-0.340.0.tgz",
      "integrity": "sha512-LpYdzPWHsfDAc5nNmVrUPLo8UedFkJqogIxNyVO19tG7qBhvNwjs+Oo4TfWB+2Qa4arFevu3vdbxR5tfWps53g==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/metro-babel-transformer/node_modules/flow-parser": {
      "version": "0.340.0",
      "resolved": "https://registry.npmjs.org/flow-parser/-/flow-parser-0.340.0.tgz",
      "integrity": "sha512-zB1DgZcBVes/hHj/upWKLhukHAIkj+6g2o0yVnxCxS1Wyi/YLX513w8XpFLJ7/LUrbSE7CIHJAEZ94smHujt9Q==",
      "license": "MIT",
      "dependencies": {
        "flow-estree": "0.340.0"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/metro-cache": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-cache/-/metro-cache-0.88.2.tgz",
      "integrity": "sha512-GVkkbIi3nDB0BRC6hGsoWOPRyGIsT3iY44qGIOwNJZGnXG6i+wzlviMu5awZ6j/u9P1EsTukpmIYsUO/ZSUwqw==",
      "license": "MIT",
      "dependencies": {
        "exponential-backoff": "^3.1.1",
        "flow-enums-runtime": "^0.0.6",
        "https-proxy-agent": "^7.0.5",
        "metro-core": "0.88.2"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-cache-key": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-cache-key/-/metro-cache-key-0.88.2.tgz",
      "integrity": "sha512-rqFt47fvKPVFUDqxB+8vZV7nuqzLSTJWl56iJ9QMCENszWl2f5ff7jmnxH4hOXb88Zff1N+jnCaD71MiX1gM8Q==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-config": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-config/-/metro-config-0.88.2.tgz",
      "integrity": "sha512-fb814JpkQ968WnOKuK/KE2atPvqobadCIwRu8Elg+Gb/EoiWLTFlcu4reLc5Flq2tcsMSJcKqTDhBBqBOr6Gig==",
      "license": "MIT",
      "dependencies": {
        "@types/connect": "^3.4.35",
        "connect": "^3.6.5",
        "flow-enums-runtime": "^0.0.6",
        "jest-validate": "^29.7.0",
        "metro": "0.88.2",
        "metro-cache": "0.88.2",
        "metro-core": "0.88.2"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-core": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-core/-/metro-core-0.88.2.tgz",
      "integrity": "sha512-r/0fKGrDLMPJtuLE+qR9/a+gp3snl19wgUo0fKE67g7CDMby9P76N+LZXsBpv2nYpoD0LEOwdb4sHfpf4RByog==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "metro-resolver": "0.88.2"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-file-map": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-file-map/-/metro-file-map-0.88.2.tgz",
      "integrity": "sha512-0xE0q8zfhq7XBAOCLLLD1TQe+OSkpelbehUf/8n4oqKkPwaCuWNJ4NAgbAqgndOLFZEHZwxZlHSY0ngqJ+ztrw==",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.4.0",
        "fb-watchman": "^2.0.0",
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "jest-worker": "^29.7.0",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-minify-terser": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-minify-terser/-/metro-minify-terser-0.88.2.tgz",
      "integrity": "sha512-kEg8oDKeIUBbnctNpzcnr4PhkIdQE/McTDGZpnjQ622GkacSKjcYmYkfhymNCklciv38ov/f2nqndZrqvf61cg==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "terser": "^5.15.0"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-resolver": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-resolver/-/metro-resolver-0.88.2.tgz",
      "integrity": "sha512-P6n85F1D38WQqNW+/3DL8vNwH0bXzd+65n+E/SX35H6gfFigAn3kB51mHZ8eEvp9vCu6XUbByn/vWUdMAdRbMg==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-runtime": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-runtime/-/metro-runtime-0.88.2.tgz",
      "integrity": "sha512-BFZZLrdLDWbu92dtRCus3azs/uKUWyl8RwlulVXc99pKFQuuryXrqHtAEFJw3hr//ymDEnIFbg3L6rqXIPbQsg==",
      "license": "MIT",
      "dependencies": {
        "@babel/runtime": "^7.25.0",
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-source-map": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-source-map/-/metro-source-map-0.88.2.tgz",
      "integrity": "sha512-V4uPd/rWFWwyPo39r8IioSHOPWphN9nk+3DYIGxREyXqBeOaIqH32PSoJBnyuMtEvIjldTrZwg2o4PJrYDx1rA==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/traverse": "^7.29.10",
        "@babel/types": "^7.29.8",
        "@types/babel__core": "^7.1.14",
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "metro-symbolicate": "0.88.2",
        "nullthrows": "^1.1.1",
        "ob1": "0.88.2",
        "source-map": "^0.5.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-source-map/node_modules/source-map": {
      "version": "0.5.7",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.5.7.tgz",
      "integrity": "sha512-LbrmJOMUSdEVxIKvdcJzQC+nQhe8FUZQTXQy6+I75skNgn3OoQ0DZA8YnFa7gp8tqtL3KPf1kmo0R5DoApeSGQ==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/metro-symbolicate": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-symbolicate/-/metro-symbolicate-0.88.2.tgz",
      "integrity": "sha512-/FrFjI8UR1QR/FOD+UJgEn5CMnT/jGA8Xusn19Lt1ZgJrTt9F9Ht437cLnHudsQRy72jXzDGuaZdAG6Q/QPASw==",
      "license": "MIT",
      "dependencies": {
        "@types/source-map": "0.5.2",
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "metro-source-map": "0.88.2",
        "nullthrows": "^1.1.1",
        "source-map": "^0.5.6",
        "vlq": "^1.0.0"
      },
      "bin": {
        "metro-symbolicate": "src/index.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-symbolicate/node_modules/source-map": {
      "version": "0.5.7",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.5.7.tgz",
      "integrity": "sha512-LbrmJOMUSdEVxIKvdcJzQC+nQhe8FUZQTXQy6+I75skNgn3OoQ0DZA8YnFa7gp8tqtL3KPf1kmo0R5DoApeSGQ==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/metro-transform-plugins": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-transform-plugins/-/metro-transform-plugins-0.88.2.tgz",
      "integrity": "sha512-kSqMCcHZUMnZezb9vmM0Foyaok25/ORgjgcDbxqLRbGNG2GHMB5oislVKk7KPXqVL9qp4TZv0/hr8aaw0t+5Pg==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/template": "^7.28.6",
        "@babel/traverse": "^7.29.10",
        "@babel/types": "^7.29.8",
        "@types/babel__core": "^7.1.14",
        "@types/babel__traverse": "^7.0.6",
        "flow-enums-runtime": "^0.0.6",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro-transform-worker": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/metro-transform-worker/-/metro-transform-worker-0.88.2.tgz",
      "integrity": "sha512-JCa1rvoNMxIImuphXCEDX4gMD9H++AqrMg6lE+S5zRWZ4c1yyzmi5rEyahi1OBwHfNqerpP958+uAgqphnrLFg==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/generator": "^7.29.1",
        "@babel/parser": "^7.29.9",
        "@babel/types": "^7.29.8",
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "flow-enums-runtime": "^0.0.6",
        "metro": "0.88.2",
        "metro-babel-transformer": "0.88.2",
        "metro-cache": "0.88.2",
        "metro-cache-key": "0.88.2",
        "metro-minify-terser": "0.88.2",
        "metro-source-map": "0.88.2",
        "metro-transform-plugins": "0.88.2",
        "nullthrows": "^1.1.1"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/metro/node_modules/flow-estree": {
      "version": "0.340.0",
      "resolved": "https://registry.npmjs.org/flow-estree/-/flow-estree-0.340.0.tgz",
      "integrity": "sha512-LpYdzPWHsfDAc5nNmVrUPLo8UedFkJqogIxNyVO19tG7qBhvNwjs+Oo4TfWB+2Qa4arFevu3vdbxR5tfWps53g==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/metro/node_modules/flow-parser": {
      "version": "0.340.0",
      "resolved": "https://registry.npmjs.org/flow-parser/-/flow-parser-0.340.0.tgz",
      "integrity": "sha512-zB1DgZcBVes/hHj/upWKLhukHAIkj+6g2o0yVnxCxS1Wyi/YLX513w8XpFLJ7/LUrbSE7CIHJAEZ94smHujt9Q==",
      "license": "MIT",
      "dependencies": {
        "flow-estree": "0.340.0"
      },
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/metro/node_modules/source-map": {
      "version": "0.5.7",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.5.7.tgz",
      "integrity": "sha512-LbrmJOMUSdEVxIKvdcJzQC+nQhe8FUZQTXQy6+I75skNgn3OoQ0DZA8YnFa7gp8tqtL3KPf1kmo0R5DoApeSGQ==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/metro/node_modules/ws": {
      "version": "7.5.15",
      "resolved": "https://registry.npmjs.org/ws/-/ws-7.5.15.tgz",
      "integrity": "sha512-BJnqpJuX9+Jc4vWQXoqKT7rjr5k5kc6PfFjtc8MeMgZGRaEBVcMwOpXqh5JIfSnm27PDlllxHggyUvB8CSMM1g==",
      "license": "MIT",
      "engines": {
        "node": ">=8.3.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": "^5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/micromatch": {
      "version": "4.0.8",
      "resolved": "https://registry.npmjs.org/micromatch/-/micromatch-4.0.8.tgz",
      "integrity": "sha512-PXwfBhYu0hBCPw8Dn0E+WDYb7af3dSLVWKi3HGv84IdF4TyFoC0ysxFd0Goxw7nSv4T/PzEJQxsYsEiFCKo2BA==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "braces": "^3.0.3",
        "picomatch": "^2.3.1"
      },
      "engines": {
        "node": ">=8.6"
      }
    },
    "node_modules/micromatch/node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/mime": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/mime/-/mime-1.6.0.tgz",
      "integrity": "sha512-x0Vn8spI+wuJ1O6S7gnbaQg8Pxh4NNHb7KSINmEWKiPE4RKOplvijn+NkmYmmRgP68mc70j2EbeTFRsrswaQeg==",
      "license": "MIT",
      "bin": {
        "mime": "cli.js"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/mime-db": {
      "version": "1.54.0",
      "resolved": "https://registry.npmjs.org/mime-db/-/mime-db-1.54.0.tgz",
      "integrity": "sha512-aU5EJuIN2WDemCcAp2vFBfp/m4EAhWJnUNSSw0ixs7/kXbd6Pg64EmwJkNdFhB8aWt1sH2CTXrLxo/iAGV3oPQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/mime-types": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/mime-types/-/mime-types-3.0.2.tgz",
      "integrity": "sha512-Lbgzdk0h4juoQ9fCKXW4by0UJqj+nOOrI9MJ1sSj4nI8aI2eo1qmvQEie4VD1glsS250n15LsWsYtCugiStS5A==",
      "license": "MIT",
      "dependencies": {
        "mime-db": "^1.54.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/mimic-fn": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/mimic-fn/-/mimic-fn-2.1.0.tgz",
      "integrity": "sha512-OqbOk5oEQeAZ8WXWydlu9HJjz9WVdEIvamMCcXmuqUYjTknH/sqsWvhQ3vgwKFRR1HpjvNBKQ37nbJgYzGqGcg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/min-indent": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/min-indent/-/min-indent-1.0.1.tgz",
      "integrity": "sha512-I9jwMn07Sy/IwOj3zVkVik2JTvgpaykDZEigL6Rx6N9LbMywwUSMtxET+7lVoDLLd3O3IXwJwvuuns8UB/HeAg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/minimatch": {
      "version": "10.2.6",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-10.2.6.tgz",
      "integrity": "sha512-vpLQEs+VLCr1nU0BXS07maYoFwlDAH0gngQuuttxIwutDFEMHq2blX+8vpgxDdK3J1PwjCJiep77OitTZ4Ll1A==",
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "brace-expansion": "^5.0.8"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/minipass": {
      "version": "7.1.3",
      "resolved": "https://registry.npmjs.org/minipass/-/minipass-7.1.3.tgz",
      "integrity": "sha512-tEBHqDnIoM/1rXME1zgka9g6Q2lcoCkxHLuc7ODJ5BxbP5d4c2Z5cGgtXAku59200Cx7diuHTOYfSBD8n6mm8A==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": ">=16 || 14 >=14.17"
      }
    },
    "node_modules/ms": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.1.3.tgz",
      "integrity": "sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==",
      "license": "MIT"
    },
    "node_modules/multitars": {
      "version": "1.0.6",
      "resolved": "https://registry.npmjs.org/multitars/-/multitars-1.0.6.tgz",
      "integrity": "sha512-eZ/3jGrAkOU8N4kJRdC7slIuYtv/B40dqU6wpyy7ZhJcoLLxPZws4Xx8NE4K7eAFmRXLIeV/cJex37lbebBVvg==",
      "license": "MIT"
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/napi-postinstall": {
      "version": "0.3.8",
      "resolved": "https://registry.npmjs.org/napi-postinstall/-/napi-postinstall-0.3.8.tgz",
      "integrity": "sha512-dHbDC5V1g/EI8OLEtL4Iuwbu0fgzmyykxenn2KnlsX9XdhTXL3gWnfbbP+ab+oUcgV6CFpb8QGyQt/ZXA0UXig==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "napi-patch": "lib/patch.js",
        "napi-postinstall": "lib/cli.js"
      },
      "engines": {
        "node": "^12.20.0 || ^14.18.0 || >=16.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/napi-postinstall"
      }
    },
    "node_modules/natural-compare": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/natural-compare/-/natural-compare-1.4.0.tgz",
      "integrity": "sha512-OWND8ei3VtNC9h7V60qff3SVobHr996CTwgxubgyQYEpg290h9J0buyECNNJexkFm5sOajh5G116RYA1c8ZMSw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/negotiator": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/negotiator/-/negotiator-1.1.0.tgz",
      "integrity": "sha512-NMPBRMJgiQHjbd8phG3Vebdx4kZ1H121rbl5IkMqeOsahptB9BKo/d7oJ3zTXqTgagn2bWlNSXkh0QUGM31RYg==",
      "license": "MIT",
      "dependencies": {
        "content-type": "^2.1.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/node-addon-api": {
      "version": "7.1.1",
      "resolved": "https://registry.npmjs.org/node-addon-api/-/node-addon-api-7.1.1.tgz",
      "integrity": "sha512-5m3bsyrjFWE1xf7nz7YXdN4udnVtXK6/Yfgn5qnahL6bCkf2yKt4k3nuTKAtT4r3IG8JNR2ncsIMdZuAzJjHQQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/node-forge": {
      "version": "1.4.5",
      "resolved": "https://registry.npmjs.org/node-forge/-/node-forge-1.4.5.tgz",
      "integrity": "sha512-z5BfO63F15VDXH2JaidFCClCyILPNIKoy1IewBTLXecAmQGNsSGbepQR+jOpam3QXvs94vj1VP6j6i4QtOojmA==",
      "license": "(BSD-3-Clause OR GPL-2.0)",
      "engines": {
        "node": ">= 6.13.0"
      }
    },
    "node_modules/node-int64": {
      "version": "0.4.0",
      "resolved": "https://registry.npmjs.org/node-int64/-/node-int64-0.4.0.tgz",
      "integrity": "sha512-O5lz91xSOeoXP6DulyHfllpq+Eg00MWitZIbtPfoSEvqIHdl5gfcY6hYzDWnj0qD5tz52PI08u9qUvSVeUBeHw==",
      "license": "MIT"
    },
    "node_modules/node-releases": {
      "version": "2.0.70",
      "resolved": "https://registry.npmjs.org/node-releases/-/node-releases-2.0.70.tgz",
      "integrity": "sha512-y/7KPRPlbPTIQqq+nXYiP3FPcnKP/9jGrMDENgjy72T2S6XhtnSjry0wbQhi7h/CR5BuR5Q4gN7zURnq9BEWIA==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/normalize-path": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/normalize-path/-/normalize-path-3.0.0.tgz",
      "integrity": "sha512-6eZs5Ls3WtCisHWp9S2GUy8dqkpGi4BVSz3GaqiE6ezub0512ESztXUwUB6C6IKbQkY2Pnb/mD4WYojCRwcwLA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/noxcturnal": {
      "version": "0.2.3",
      "resolved": "https://registry.npmjs.org/noxcturnal/-/noxcturnal-0.2.3.tgz",
      "integrity": "sha512-8I8TF+FKJNiQzrq/mEZK52QOBz9KDKR3GsiuG8XfJEdXMtlpL1FXObeE5kEp5zqI+ICtNzQB77fifIiKNmAtHw==",
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.20.0",
        "@oxc-project/types": "0.154.0"
      },
      "engines": {
        "node": ">=18"
      },
      "optionalDependencies": {
        "@noxcturnal/noxcturnal-darwin-arm64": "0.2.3",
        "@noxcturnal/noxcturnal-darwin-x64": "0.2.3",
        "@noxcturnal/noxcturnal-linux-arm64-gnu": "0.2.3",
        "@noxcturnal/noxcturnal-linux-arm64-musl": "0.2.3",
        "@noxcturnal/noxcturnal-linux-x64-gnu": "0.2.3",
        "@noxcturnal/noxcturnal-linux-x64-musl": "0.2.3",
        "@noxcturnal/noxcturnal-win32-arm64-msvc": "0.2.3",
        "@noxcturnal/noxcturnal-win32-x64-msvc": "0.2.3"
      }
    },
    "node_modules/npm-package-arg": {
      "version": "11.0.3",
      "resolved": "https://registry.npmjs.org/npm-package-arg/-/npm-package-arg-11.0.3.tgz",
      "integrity": "sha512-sHGJy8sOC1YraBywpzQlIKBE4pBbGbiF95U6Auspzyem956E0+FtDtsx1ZxlOJkQCZ1AFXAY/yuvtFYrOxF+Bw==",
      "license": "ISC",
      "dependencies": {
        "hosted-git-info": "^7.0.0",
        "proc-log": "^4.0.0",
        "semver": "^7.3.5",
        "validate-npm-package-name": "^5.0.0"
      },
      "engines": {
        "node": "^16.14.0 || >=18.0.0"
      }
    },
    "node_modules/npm-package-arg/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/npm-run-path": {
      "version": "4.0.1",
      "resolved": "https://registry.npmjs.org/npm-run-path/-/npm-run-path-4.0.1.tgz",
      "integrity": "sha512-S48WzZW777zhNIrn7gxOlISNAqi9ZC/uQFnRdbeIHhZhCA6UqpkOT8T1G7BvfdgP4Er8gF4sUbaS0i7QvIfCWw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "path-key": "^3.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/nth-check": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/nth-check/-/nth-check-2.1.1.tgz",
      "integrity": "sha512-lqjrjmaOoAnWfMmBPL+XNnynZh2+swxiX3WUE0s4yEHI6m+AwrK2UZOimIRl3X/4QctVqS8AiZjFqyOGrMXb/w==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "boolbase": "^1.0.0"
      },
      "funding": {
        "url": "https://github.com/fb55/nth-check?sponsor=1"
      }
    },
    "node_modules/nullthrows": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/nullthrows/-/nullthrows-1.1.1.tgz",
      "integrity": "sha512-2vPPEi+Z7WqML2jZYddDIfy5Dqb0r2fze2zTxNNknZaFpVHU3mFB3R+DWeJWGVx0ecvttSGlJTI+WG+8Z4cDWw==",
      "license": "MIT"
    },
    "node_modules/nwsapi": {
      "version": "2.2.28",
      "resolved": "https://registry.npmjs.org/nwsapi/-/nwsapi-2.2.28.tgz",
      "integrity": "sha512-IlVB7OS7qrOsVYlpnFIkETjMwT9jwvmocJmmM+GZU/PAB3uGi9Ezd7vcWhWBUnSc0ya4ppmQITOyP1ez9gg8cg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/ob1": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/ob1/-/ob1-0.88.2.tgz",
      "integrity": "sha512-fJTrdLyxHICn3qSI6ozl1fiMueJt7/JEju1tgTMLKi6ulPYZfKICa7xclUge+jDtMJosJ5wiGYBW7D52WjDCsg==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/on-finished": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/on-finished/-/on-finished-2.3.0.tgz",
      "integrity": "sha512-ikqdkGAAyf/X/gPhXGvfgAytDZtDbr+bkNUJ0N9h5MI/dmdgCs3l6hoHrcUv41sRKew3jIwrp4qQDXiK99Utww==",
      "license": "MIT",
      "dependencies": {
        "ee-first": "1.1.1"
      },
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/on-headers": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/on-headers/-/on-headers-1.1.0.tgz",
      "integrity": "sha512-737ZY3yNnXy37FHkQxPzt4UZ2UWPWiCZWLvFZ4fu5cueciegX0zGPnrlY6bwRg4FdQOe9YU8MkmJwGhoMybl8A==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/once": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/once/-/once-1.4.0.tgz",
      "integrity": "sha512-lNaJgI+2Q5URQBkccEKHTQOPaXdUxnZZElQTZY0MFUAuaEqe1E+Nyvgdz/aIyNi6Z9MzO5dv1H8n58/GELp3+w==",
      "dev": true,
      "license": "ISC",
      "peer": true,
      "dependencies": {
        "wrappy": "1"
      }
    },
    "node_modules/onetime": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/onetime/-/onetime-5.1.2.tgz",
      "integrity": "sha512-kbpaSSGJTWdAY5KPVeMOKXSrPtr8C8C7wodJbcsd51jRnmD+GZu8Y0VoU6Dm5Z4vWr0Ig/1NKuWRKf7j5aaYSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "mimic-fn": "^2.1.0"
      },
      "engines": {
        "node": ">=6"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/open": {
      "version": "8.4.2",
      "resolved": "https://registry.npmjs.org/open/-/open-8.4.2.tgz",
      "integrity": "sha512-7x81NCL719oNbsq/3mh+hVrAWmFuEYUqrq/Iw3kUzH8ReypT9QQ0BLoJS7/G9k6N81XjW4qHWtjWwe/9eLy1EQ==",
      "license": "MIT",
      "dependencies": {
        "define-lazy-prop": "^2.0.0",
        "is-docker": "^2.1.1",
        "is-wsl": "^2.2.0"
      },
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/ora": {
      "version": "3.4.0",
      "resolved": "https://registry.npmjs.org/ora/-/ora-3.4.0.tgz",
      "integrity": "sha512-eNwHudNbO1folBP3JsZ19v9azXWtQZjICdr3Q0TDPIaeBQ3mXLrh54wM+er0+hSp+dWKf+Z8KM58CYzEyIYxYg==",
      "license": "MIT",
      "dependencies": {
        "chalk": "^2.4.2",
        "cli-cursor": "^2.1.0",
        "cli-spinners": "^2.0.0",
        "log-symbols": "^2.2.0",
        "strip-ansi": "^5.2.0",
        "wcwidth": "^1.0.1"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/ora/node_modules/ansi-regex": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-4.1.1.tgz",
      "integrity": "sha512-ILlv4k/3f6vfQ4OoP2AGvirOktlQ98ZEL1k9FaQjxa3L1abBgbuTDAdPOpvbGncC0BTVQrl+OM8xZGK6tWXt7g==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/ora/node_modules/ansi-styles": {
      "version": "3.2.1",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-3.2.1.tgz",
      "integrity": "sha512-VT0ZI6kZRdTh8YyJw3SMbYm/u+NqfsAxEpWO0Pf9sq8/e94WxxOpPKx9FR1FlyCtOVDNOQ+8ntlqFxiRc+r5qA==",
      "license": "MIT",
      "dependencies": {
        "color-convert": "^1.9.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/ora/node_modules/chalk": {
      "version": "2.4.2",
      "resolved": "https://registry.npmjs.org/chalk/-/chalk-2.4.2.tgz",
      "integrity": "sha512-Mti+f9lpJNcwF4tWV8/OrTTtF1gZi+f8FqlyAdouralcFWFQWF2+NgCHShjkCb+IFBLq9buZwE1xckQU4peSuQ==",
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^3.2.1",
        "escape-string-regexp": "^1.0.5",
        "supports-color": "^5.3.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/ora/node_modules/color-convert": {
      "version": "1.9.3",
      "resolved": "https://registry.npmjs.org/color-convert/-/color-convert-1.9.3.tgz",
      "integrity": "sha512-QfAUtd+vFdAtFQcC8CCyYt1fYWxSqAiK2cSD6zDB8N3cpsEBAvRxp9zOGg6G/SHHJYAT88/az/IuDGALsNVbGg==",
      "license": "MIT",
      "dependencies": {
        "color-name": "1.1.3"
      }
    },
    "node_modules/ora/node_modules/color-name": {
      "version": "1.1.3",
      "resolved": "https://registry.npmjs.org/color-name/-/color-name-1.1.3.tgz",
      "integrity": "sha512-72fSenhMw2HZMTVHeCA9KCmpEIbzWiQsjN+BHcBbS9vr1mtt+vJjPdksIBNUmKAW8TFUDPJK5SUU3QhE9NEXDw==",
      "license": "MIT"
    },
    "node_modules/ora/node_modules/escape-string-regexp": {
      "version": "1.0.5",
      "resolved": "https://registry.npmjs.org/escape-string-regexp/-/escape-string-regexp-1.0.5.tgz",
      "integrity": "sha512-vbRorB5FUQWvla16U8R/qgaFIya2qGzwDrNmCZuYKrbdSUMG6I1ZCGQRefkRVhuOkIGVne7BQ35DSfo1qvJqFg==",
      "license": "MIT",
      "engines": {
        "node": ">=0.8.0"
      }
    },
    "node_modules/ora/node_modules/has-flag": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/has-flag/-/has-flag-3.0.0.tgz",
      "integrity": "sha512-sKJf1+ceQBr4SMkvQnBDNDtf4TXpVhVGateu0t918bl30FnbE2m4vNLX+VWe/dpjlb+HugGYzW7uQXH98HPEYw==",
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/ora/node_modules/strip-ansi": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-5.2.0.tgz",
      "integrity": "sha512-DuRs1gKbBqsMKIZlrffwlug8MHkcnpjs5VPmL1PAh+mA30U0DTotfDZ0d2UUsXpPmPmMMJ6W773MaA3J+lbiWA==",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^4.1.0"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/ora/node_modules/supports-color": {
      "version": "5.5.0",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-5.5.0.tgz",
      "integrity": "sha512-QjVjwdXIt408MIiAqCX4oUKsgU2EqAGzs2Ppkm4aQYbjm+ZEWEcW4SfFNTr4uMNZma0ey4f5lgLrkB0aX0QMow==",
      "license": "MIT",
      "dependencies": {
        "has-flag": "^3.0.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/p-limit": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/p-limit/-/p-limit-3.1.0.tgz",
      "integrity": "sha512-TYOanM3wGwNGsZN2cVTYPArw454xnXj5qmWF1bEoAc4+cU/ol7GVh7odevjp1FNHduHc3KZMcFduxU5Xc6uJRQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "yocto-queue": "^0.1.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/p-locate": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/p-locate/-/p-locate-4.1.0.tgz",
      "integrity": "sha512-R79ZZ/0wAxKGu3oYMlz8jy/kbhsNrS7SKZ7PxEHBgJ5+F2mtFW2fK2cOtBh1cHYkQsbzFV7I+EoRKe6Yt0oK7A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "p-limit": "^2.2.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/p-locate/node_modules/p-limit": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/p-limit/-/p-limit-2.3.0.tgz",
      "integrity": "sha512-//88mFWSJx8lxCzwdAABTJL2MyWB12+eIY7MDL2SqLmAkeKU9qxRvWuSyTjm3FUmpBEMuFfckAIqEaVGUDxb6w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "p-try": "^2.0.0"
      },
      "engines": {
        "node": ">=6"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/p-try": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/p-try/-/p-try-2.2.0.tgz",
      "integrity": "sha512-R4nPAVTAU0B9D35/Gk3uJf/7XYbQcyohSKdvAxIRSNghFl4e71hVoGnBNQz9cWaXxO2I10KTC+3jMdvvoKw6dQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/package-json-from-dist": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/package-json-from-dist/-/package-json-from-dist-1.0.1.tgz",
      "integrity": "sha512-UEZIS3/by4OC8vL3P2dTXRETpebLI2NiI5vIrjaD/5UtrkFX/tNbwjTSRAGC/+7CAo2pIcBaRgWmcBBHcsaCIw==",
      "dev": true,
      "license": "BlueOak-1.0.0"
    },
    "node_modules/parse-json": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/parse-json/-/parse-json-5.2.0.tgz",
      "integrity": "sha512-ayCKvm/phCGxOkYRSCM82iDwct8/EonSEgCSxWxD7ve6jHggsFl4fZVQBPRNgQoKiuV/odhFrGzQXZwbifC8Rg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.0.0",
        "error-ex": "^1.3.1",
        "json-parse-even-better-errors": "^2.3.0",
        "lines-and-columns": "^1.1.6"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/parse-png": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/parse-png/-/parse-png-2.1.0.tgz",
      "integrity": "sha512-Nt/a5SfCLiTnQAjx3fHlqp8hRgTL3z7kTQZzvIMS9uCAepnCyjpdEc6M/sz69WqMBdaDBw9sF1F1UaHROYzGkQ==",
      "license": "MIT",
      "dependencies": {
        "pngjs": "^3.3.0"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/parse5": {
      "version": "7.3.0",
      "resolved": "https://registry.npmjs.org/parse5/-/parse5-7.3.0.tgz",
      "integrity": "sha512-IInvU7fabl34qmi9gY8XOVxhYyMyuH2xUNpb2q8/Y+7552KlejkRvqvD19nMoUW/uQGGbqNpA6Tufu5FL5BZgw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "entities": "^6.0.0"
      },
      "funding": {
        "url": "https://github.com/inikulin/parse5?sponsor=1"
      }
    },
    "node_modules/parseurl": {
      "version": "1.3.3",
      "resolved": "https://registry.npmjs.org/parseurl/-/parseurl-1.3.3.tgz",
      "integrity": "sha512-CiyeOxFT/JZyN5m0z9PfXw4SCBJ6Sygz1Dpl0wqjlhDEGGBP1GnsUVEL0p63hoG1fcj3fHynXi9NYO4nWOL+qQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/path-exists": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/path-exists/-/path-exists-4.0.0.tgz",
      "integrity": "sha512-ak9Qy5Q7jYb2Wwcey5Fpvg2KoAc/ZIhLSLOSBmRmygPsGwkVVt0fZa0qrtMz+m6tJTAHfZQ8FnmB4MG4LWy7/w==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/path-is-absolute": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/path-is-absolute/-/path-is-absolute-1.0.1.tgz",
      "integrity": "sha512-AVbw3UJ2e9bq64vSaS9Am0fje1Pa8pbGqTTsmXfaIiMpnr5DlDhfJOuLj9Sf95ZPVDAUerDfEk88MPmPe7UCQg==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/path-key": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/path-key/-/path-key-3.1.1.tgz",
      "integrity": "sha512-ojmeN0qd+y0jszEtoY48r0Peq5dwMEkIlCOu6Q5f41lfkswXuKtYrhgoTpLnyIcHm24Uhqx+5Tqm2InSwLhE6Q==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/path-parse": {
      "version": "1.0.7",
      "resolved": "https://registry.npmjs.org/path-parse/-/path-parse-1.0.7.tgz",
      "integrity": "sha512-LDJzPVEEEPR+y48z93A0Ed0yXb8pAByGWo/k5YYdYgpY2/2EsOsksJrq7lOHxryrVOn1ejG6oAp8ahvOIQD8sw==",
      "license": "MIT"
    },
    "node_modules/path-scurry": {
      "version": "1.11.1",
      "resolved": "https://registry.npmjs.org/path-scurry/-/path-scurry-1.11.1.tgz",
      "integrity": "sha512-Xa4Nw17FS9ApQFJ9umLiJS4orGjm7ZzwUrwamcGQuHSzDyth9boKDaycYdDcZDuqYATXw4HFXgaqWTctW/v1HA==",
      "dev": true,
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^10.2.0",
        "minipass": "^5.0.0 || ^6.0.2 || ^7.0.0"
      },
      "engines": {
        "node": ">=16 || 14 >=14.18"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/path-scurry/node_modules/lru-cache": {
      "version": "10.4.3",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-10.4.3.tgz",
      "integrity": "sha512-JNAzZcXrCt42VGLuYz0zfAzDfAvJWW6AfYlDBQyDV5DClI2m5sAmK+OIO7s59XfsRsWHp02jAJrRadPRGTt6SQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "license": "ISC"
    },
    "node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/pirates": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/pirates/-/pirates-4.0.7.tgz",
      "integrity": "sha512-TfySrs/5nm8fQJDcBDuUng3VOUKsd7S+zqvbOTiGXHfxX4wK31ard+hoNuvkicM/2YFzlpDgABOevKSsB4G/FA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/pkg-dir": {
      "version": "4.2.0",
      "resolved": "https://registry.npmjs.org/pkg-dir/-/pkg-dir-4.2.0.tgz",
      "integrity": "sha512-HRDzbaKjC+AOWVXxAU/x54COGeIv9eb+6CkDSQoNTt4XyWoIJvuPsXizxu/Fr23EiekbtZwmh1IcIG/l/a10GQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "find-up": "^4.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/plist": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/plist/-/plist-3.1.1.tgz",
      "integrity": "sha512-ZIfcLJC+7E7FBFnDxm9MPmt7D+DidyQ26lewieO75AdhA2ayMtsJSES0iWzqJQbcVRSrTufQoy0DR94xHue0oA==",
      "license": "MIT",
      "dependencies": {
        "@xmldom/xmldom": "^0.9.10",
        "base64-js": "^1.5.1",
        "xmlbuilder": "^15.1.1"
      },
      "engines": {
        "node": ">=10.4.0"
      }
    },
    "node_modules/plist/node_modules/@xmldom/xmldom": {
      "version": "0.9.12",
      "resolved": "https://registry.npmjs.org/@xmldom/xmldom/-/xmldom-0.9.12.tgz",
      "integrity": "sha512-5AXjrcMClTryPe9LgZrygpB1lj7s0S9E0+W+AHaVKAVyHanafK86iPSvG5xHVSp/jC+VH1UXu0TAEmY279xH7A==",
      "license": "MIT",
      "engines": {
        "node": ">=14.6"
      }
    },
    "node_modules/pngjs": {
      "version": "3.4.0",
      "resolved": "https://registry.npmjs.org/pngjs/-/pngjs-3.4.0.tgz",
      "integrity": "sha512-NCrCHhWmnQklfH4MtJMRjZ2a8c80qXeMlQMv2uVp9ISJMTt562SbGd6n2oq0PaPgKm7Z6pL9E2UlLIhC+SHL3w==",
      "license": "MIT",
      "engines": {
        "node": ">=4.0.0"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.35",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.35.tgz",
      "integrity": "sha512-BcO2AITrmcLMT9E6ePMePF2b8zIO3bDQrwcojnCZFncJ0V5cdITS09TOST7mj1wm/lCCMPmwkYUX3kY5zdLifA==",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.3.0"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/prettier": {
      "version": "3.10.3",
      "resolved": "https://registry.npmjs.org/prettier/-/prettier-3.10.3.tgz",
      "integrity": "sha512-BTnIlluKDaNehpeqxmLdnGWzqQymkp9A7bk0oPcKBeXaTGreVa0Kc/Wmu/T1baKNCbxvDPBVCaRP4ZGCfL16QA==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "prettier": "bin/prettier.cjs"
      },
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/prettier/prettier?sponsor=1"
      }
    },
    "node_modules/pretty-format": {
      "version": "30.5.1",
      "resolved": "https://registry.npmjs.org/pretty-format/-/pretty-format-30.5.1.tgz",
      "integrity": "sha512-byhRAPguVKMQIj4kjJwJ5lAskVhfuiSdiYl/aLTWpgkGEmic2jYhJh1yE9ih8Ox44Xg9ccCT11/S6QrzSJuNrg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jest/react-is-18": "npm:react-is@^18.3.1",
        "@jest/react-is-19": "npm:react-is@^19.2.5",
        "@jest/schemas": "30.5.0",
        "ansi-styles": "^5.2.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/pretty-format/node_modules/@jest/schemas": {
      "version": "30.5.0",
      "resolved": "https://registry.npmjs.org/@jest/schemas/-/schemas-30.5.0.tgz",
      "integrity": "sha512-/hunigyNpc4RCjC0VaW3f5RCUZVM2+WQ65qP7z083Gmvac7or2LI50XVNOtE4YPgBpV0yxYiAgorAPGniCoJmg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@sinclair/typebox": "^0.34.0"
      },
      "engines": {
        "node": "^18.14.0 || ^20.0.0 || ^22.0.0 || >=24.0.0"
      }
    },
    "node_modules/pretty-format/node_modules/@sinclair/typebox": {
      "version": "0.34.52",
      "resolved": "https://registry.npmjs.org/@sinclair/typebox/-/typebox-0.34.52.tgz",
      "integrity": "sha512-XiMQh7qqVlxZzcVD+kkGMNGMzcTrDMLWI7S4x7z1MkCkbDPrekpZXEUK0eZqZFMuHQg2a2DZOcDIh9o5v3Gonw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/pretty-format/node_modules/ansi-styles": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-5.2.0.tgz",
      "integrity": "sha512-Cxwpt2SfTzTtXcfOlzGEee8O+c+MmUgGrNiBcXnuWxuFJHe6a5Hz7qwhwe5OgaSYI0IJvkLqWX1ASG+cJOkEiA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/proc-log": {
      "version": "4.2.0",
      "resolved": "https://registry.npmjs.org/proc-log/-/proc-log-4.2.0.tgz",
      "integrity": "sha512-g8+OnU/L2v+wyiVK+D5fA34J7EH8jZ8DDlvwhRCMxmMj7UCBvxiO1mGeN+36JXIKF4zevU4kRBd8lVgG9vLelA==",
      "license": "ISC",
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/progress": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/progress/-/progress-2.0.3.tgz",
      "integrity": "sha512-7PiHtLll5LdnKIMw100I+8xJXR5gW2QwWYkT6iJva0bXitZKa/XMrSbdmg3r2Xnaidz9Qumd0VPaMrZlF9V9sA==",
      "license": "MIT",
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/promise": {
      "version": "8.3.0",
      "resolved": "https://registry.npmjs.org/promise/-/promise-8.3.0.tgz",
      "integrity": "sha512-rZPNPKTOYVNEEKFaq1HqTgOwZD+4/YHS5ukLzQCypkj+OkYx7iv0mA91lJlpPPZ8vMau3IIGj5Qlwrx+8iiSmg==",
      "license": "MIT",
      "dependencies": {
        "asap": "~2.0.6"
      }
    },
    "node_modules/prompts": {
      "version": "2.4.2",
      "resolved": "https://registry.npmjs.org/prompts/-/prompts-2.4.2.tgz",
      "integrity": "sha512-NxNv/kLguCA7p3jE8oL2aEBsrJWgAakBpgmgK6lpPWV+WuOmY6r2/zbAVnP+T8bQlA0nzHXSJSJW0Hq7ylaD2Q==",
      "license": "MIT",
      "dependencies": {
        "kleur": "^3.0.3",
        "sisteransi": "^1.0.5"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/punycode": {
      "version": "2.3.1",
      "resolved": "https://registry.npmjs.org/punycode/-/punycode-2.3.1.tgz",
      "integrity": "sha512-vYt7UD1U9Wg6138shLtLOvdAu+8DsC/ilFtEVHcH+wydcSpNE20AfSOduf6MkRFahL5FY7X1oU7nKVZFtfq8Fg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/pure-rand": {
      "version": "7.0.1",
      "resolved": "https://registry.npmjs.org/pure-rand/-/pure-rand-7.0.1.tgz",
      "integrity": "sha512-oTUZM/NAZS8p7ANR3SHh30kXB+zK2r2BPcEn/awJIbOvq82WoMN4p62AWWp3Hhw50G0xMsw1mhIBLqHw64EcNQ==",
      "dev": true,
      "funding": [
        {
          "type": "individual",
          "url": "https://github.com/sponsors/dubzzz"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/fast-check"
        }
      ],
      "license": "MIT"
    },
    "node_modules/range-parser": {
      "version": "1.2.1",
      "resolved": "https://registry.npmjs.org/range-parser/-/range-parser-1.2.1.tgz",
      "integrity": "sha512-Hrgsx+orqoygnmhFbKaHE6c296J+HTAQXoxEF6gNupROmmGJRoyzfG3ccAveqCBrwr/2yxQ5BVd/GTl5agOwSg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/react": {
      "version": "19.3.0",
      "resolved": "https://registry.npmjs.org/react/-/react-19.3.0.tgz",
      "integrity": "sha512-E8LUcbtBWt20bbl2YoHfx4ZDBdxVTfOKtCZn9cDSJ4l6/nuoApcpIBcj47t2wZoVX8g2ZHuMHbiShgCR1T5Sog==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-devtools-core": {
      "version": "6.1.5",
      "resolved": "https://registry.npmjs.org/react-devtools-core/-/react-devtools-core-6.1.5.tgz",
      "integrity": "sha512-ePrwPfxAnB+7hgnEr8vpKxL9cmnp7F322t8oqcPshbIQQhDKgFDW4tjhF2wjVbdXF9O/nyuy3sQWd9JGpiLPvA==",
      "license": "MIT",
      "dependencies": {
        "shell-quote": "^1.6.1",
        "ws": "^7"
      }
    },
    "node_modules/react-devtools-core/node_modules/ws": {
      "version": "7.5.15",
      "resolved": "https://registry.npmjs.org/ws/-/ws-7.5.15.tgz",
      "integrity": "sha512-BJnqpJuX9+Jc4vWQXoqKT7rjr5k5kc6PfFjtc8MeMgZGRaEBVcMwOpXqh5JIfSnm27PDlllxHggyUvB8CSMM1g==",
      "license": "MIT",
      "engines": {
        "node": ">=8.3.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": "^5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/react-freeze": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/react-freeze/-/react-freeze-1.0.4.tgz",
      "integrity": "sha512-r4F0Sec0BLxWicc7HEyo2x3/2icUTrRmDjaaRyzzn+7aDyFZliszMDOgLVwSnQnYENOlL1o569Ze2HZefk8clA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "peerDependencies": {
        "react": ">=17.0.0"
      }
    },
    "node_modules/react-hook-form": {
      "version": "7.93.0",
      "resolved": "https://registry.npmjs.org/react-hook-form/-/react-hook-form-7.93.0.tgz",
      "integrity": "sha512-2SOCGeOwo6l9e9ztFj43WaqfxHYmum0hPtESqbfLxMJVdcDtHk6SU0Jp5ErBDNYilCO6hRJeMu79cqZuMQAhsA==",
      "license": "MIT",
      "engines": {
        "node": ">=18.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/react-hook-form"
      },
      "peerDependencies": {
        "@types/react": "*",
        "react": "^16.8.0 || ^17 || ^18 || ^19"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        }
      }
    },
    "node_modules/react-is": {
      "version": "19.3.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-19.3.1.tgz",
      "integrity": "sha512-RRieF6IyxQBkcK6pP8xOHprLTPW6QjRkbGdImtqNme+/hYVwCZkLQLdlZGOhUqXwkS9IEynaGvPJtv6XB/cz0Q==",
      "license": "MIT"
    },
    "node_modules/react-native": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/react-native/-/react-native-0.88.2.tgz",
      "integrity": "sha512-+J5vQDLtZWLqqF5He+ooqJsM9ghSIGFBocxAmzP7g7Im1O5QN9i0DLDRSa1p4bqzU3vQkP8ZDHA5K0ngS6bxXA==",
      "license": "MIT",
      "dependencies": {
        "@react-native/asset-utils": "0.88.2",
        "@react-native/codegen": "0.88.2",
        "@react-native/community-cli-plugin": "0.88.2",
        "@react-native/gradle-plugin": "0.88.2",
        "@react-native/normalize-colors": "0.88.2",
        "@react-native/virtualized-lists": "0.88.2",
        "anser": "^1.4.9",
        "ansi-regex": "^5.0.0",
        "base64-js": "^1.5.1",
        "flow-enums-runtime": "^0.0.6",
        "flow-parser": "0.327.0",
        "hermes-compiler": "260318099.0.5",
        "invariant": "^2.2.4",
        "memoize-one": "^5.0.0",
        "metro-runtime": "^0.87.1",
        "metro-source-map": "^0.87.1",
        "nullthrows": "^1.1.1",
        "pretty-format": "^29.7.0",
        "promise": "^8.3.0",
        "react-devtools-core": "^6.1.5",
        "react-refresh": "^0.14.0",
        "regenerator-runtime": "^0.13.2",
        "scheduler": "0.28.0",
        "semver": "^7.1.3",
        "stacktrace-parser": "^0.1.10",
        "tinyglobby": "^0.2.15",
        "whatwg-fetch": "^3.0.0",
        "ws": "^7.5.10",
        "yargs": "^17.6.2"
      },
      "bin": {
        "react-native": "cli.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      },
      "peerDependencies": {
        "@types/react": "^19.1.1",
        "react": "^19.3.0"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        }
      }
    },
    "node_modules/react-native-gesture-handler": {
      "version": "3.3.0",
      "resolved": "https://registry.npmjs.org/react-native-gesture-handler/-/react-native-gesture-handler-3.3.0.tgz",
      "integrity": "sha512-ZCTlJ09nE3GPbm7J74lvwpxmx1TQ/7MDlHZNLARVYTN82k21mJUJ7BmI9eWjEi8eevHiAudI5O1Cpnt0rJfoJA==",
      "license": "MIT",
      "dependencies": {
        "@types/react-test-renderer": "^19.1.0",
        "invariant": "^2.2.4"
      },
      "peerDependencies": {
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/react-native-gifted-charts": {
      "version": "1.4.83",
      "resolved": "https://registry.npmjs.org/react-native-gifted-charts/-/react-native-gifted-charts-1.4.83.tgz",
      "integrity": "sha512-nl+8/M2dUWKqq/m49t0ZY4rZTpwbsrtFzPPTZy035vPdgEwJ7AOeqGO7wso1iCe/gMleWSXVZ3XCpt/x3cZy/w==",
      "license": "MIT",
      "dependencies": {
        "gifted-charts-core": "0.1.85"
      },
      "peerDependencies": {
        "expo-linear-gradient": "*",
        "react": "*",
        "react-native": "*",
        "react-native-linear-gradient": "*",
        "react-native-svg": "*"
      },
      "peerDependenciesMeta": {
        "expo-linear-gradient": {
          "optional": true
        },
        "react-native-linear-gradient": {
          "optional": true
        }
      }
    },
    "node_modules/react-native-is-edge-to-edge": {
      "version": "1.3.1",
      "resolved": "https://registry.npmjs.org/react-native-is-edge-to-edge/-/react-native-is-edge-to-edge-1.3.1.tgz",
      "integrity": "sha512-NIXU/iT5+ORyCc7p0z2nnlkouYKX425vuU1OEm6bMMtWWR9yvb+Xg5AZmImTKoF9abxCPqrKC3rOZsKzUYgYZA==",
      "license": "MIT",
      "peerDependencies": {
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/react-native-reanimated": {
      "version": "4.7.1",
      "resolved": "https://registry.npmjs.org/react-native-reanimated/-/react-native-reanimated-4.7.1.tgz",
      "integrity": "sha512-HviDFSZ6V4KTRsrLS6hRbBJ4j63l/L8a5az0EoWdJwaMLYnBNyYISTDxwXpEYkMbAbLzCMCviIdiOxXHYQWcNA==",
      "license": "MIT",
      "dependencies": {
        "react-native-is-edge-to-edge": "^1.3.1",
        "semver": "^7.7.3"
      },
      "peerDependencies": {
        "react": "*",
        "react-native": "0.86 - 0.88",
        "react-native-worklets": "0.13.x"
      }
    },
    "node_modules/react-native-reanimated/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/react-native-safe-area-context": {
      "version": "5.11.1",
      "resolved": "https://registry.npmjs.org/react-native-safe-area-context/-/react-native-safe-area-context-5.11.1.tgz",
      "integrity": "sha512-yCltXXwhwp42vMqfhAsH5BWgAysbLNgwfn3PDwNpOn/CgwfM+eMWgScZIbHbMzJYNLi5bKJEOIUEG4RwKNiECA==",
      "license": "MIT",
      "peerDependencies": {
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/react-native-screens": {
      "version": "4.31.0",
      "resolved": "https://registry.npmjs.org/react-native-screens/-/react-native-screens-4.31.0.tgz",
      "integrity": "sha512-PbTiP2fN+KTgTOYNnM1f+z2vmK7N67upknSDXw/gIwYynbGX70Ghe/gdFsu6ABuEfbwTAg87Pue5fd7vpLPLBw==",
      "license": "MIT",
      "dependencies": {
        "react-freeze": "^1.0.0",
        "warn-once": "^0.1.0"
      },
      "peerDependencies": {
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/react-native-svg": {
      "version": "15.16.0",
      "resolved": "https://registry.npmjs.org/react-native-svg/-/react-native-svg-15.16.0.tgz",
      "integrity": "sha512-uh8yktufYeRU3W9Omi8+SPyLF9BVN4JmLflSgc9oOcKkSKk/S5JUmmTjKZq/L8GHfQUtCvcu/W6X4xhEfBBAjQ==",
      "license": "MIT",
      "dependencies": {
        "css-select": "^5.1.0",
        "css-tree": "^1.1.3"
      },
      "peerDependencies": {
        "react": "*",
        "react-native": "*"
      }
    },
    "node_modules/react-native-worklets": {
      "version": "0.13.3",
      "resolved": "https://registry.npmjs.org/react-native-worklets/-/react-native-worklets-0.13.3.tgz",
      "integrity": "sha512-lda2bL9pj2QMjssucCsB8W0D2+cRLwe1I8KFKWGklgBTxyQBD9m4uHC8OIGngKw5mVso4DAFF26tMRvOSRDk+Q==",
      "license": "MIT",
      "dependencies": {
        "@babel/generator": "^7.27.1",
        "@babel/plugin-transform-arrow-functions": "^7.27.1",
        "@babel/plugin-transform-class-properties": "^7.28.6",
        "@babel/plugin-transform-classes": "^7.28.6",
        "@babel/plugin-transform-nullish-coalescing-operator": "^7.28.6",
        "@babel/plugin-transform-optional-chaining": "^7.28.6",
        "@babel/plugin-transform-shorthand-properties": "^7.27.1",
        "@babel/plugin-transform-template-literals": "^7.27.1",
        "@babel/plugin-transform-unicode-regex": "^7.27.1",
        "@babel/preset-typescript": "^7.28.5",
        "@babel/traverse": "^7.27.1",
        "@babel/types": "^7.27.1",
        "@jridgewell/remapping": "^2.3.5",
        "convert-source-map": "^2.0.0",
        "semver": "^7.7.4",
        "whatwg-fetch": "^3.6.20"
      },
      "peerDependencies": {
        "@babel/core": "*",
        "@react-native/metro-config": "*",
        "react": "*",
        "react-native": "0.86 - 0.88"
      }
    },
    "node_modules/react-native-worklets/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/react-native/node_modules/@react-native/normalize-colors": {
      "version": "0.88.2",
      "resolved": "https://registry.npmjs.org/@react-native/normalize-colors/-/normalize-colors-0.88.2.tgz",
      "integrity": "sha512-mNyPIowOVF69TtapUamISRBdvUd5KHMlUhRz72837XoZyQkL/XM6X/oa7lMlSth+WyMlztPEiQtmWOiDK0UtlQ==",
      "license": "MIT"
    },
    "node_modules/react-native/node_modules/ansi-styles": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-5.2.0.tgz",
      "integrity": "sha512-Cxwpt2SfTzTtXcfOlzGEee8O+c+MmUgGrNiBcXnuWxuFJHe6a5Hz7qwhwe5OgaSYI0IJvkLqWX1ASG+cJOkEiA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/react-native/node_modules/metro-runtime": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-runtime/-/metro-runtime-0.87.4.tgz",
      "integrity": "sha512-GO8dVbAPPRdw7/gZ8zFm0Ooc9O1sDWDe5zWh4oknuigodQvC3E7+VT0Kzd4guAocBpOa3sSy9ebTqmNfhSYixg==",
      "license": "MIT",
      "dependencies": {
        "@babel/runtime": "^7.25.0",
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/react-native/node_modules/metro-source-map": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-source-map/-/metro-source-map-0.87.4.tgz",
      "integrity": "sha512-1R9qlUS4GPqYhrAA0s15LQj6PhDVuCniGHm97IGef3+eFQdcgQ/VBf+oTN7ll7NUgi1YZbAyv/baP4dEGF0JVw==",
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.25.2",
        "@babel/traverse": "^7.29.10",
        "@babel/types": "^7.29.8",
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "metro-symbolicate": "0.87.4",
        "nullthrows": "^1.1.1",
        "ob1": "0.87.4",
        "source-map": "^0.5.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/react-native/node_modules/metro-symbolicate": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/metro-symbolicate/-/metro-symbolicate-0.87.4.tgz",
      "integrity": "sha512-32ExdwxpA2fnQmNx4TRHqgR+RHjZetj0xyTpHvgYxvDDE82PFEzVDg19smsZu0Eniawt11MroDtGfzLeEH/7Hg==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6",
        "invariant": "^2.2.4",
        "metro-source-map": "0.87.4",
        "nullthrows": "^1.1.1",
        "source-map": "^0.5.6",
        "vlq": "^1.0.0"
      },
      "bin": {
        "metro-symbolicate": "src/index.js"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/react-native/node_modules/ob1": {
      "version": "0.87.4",
      "resolved": "https://registry.npmjs.org/ob1/-/ob1-0.87.4.tgz",
      "integrity": "sha512-enYEmVMAg+mAf3Kl6S0BSSSJJsop8lMLPhHSRYLG5Ebc9sA7emzRjLlssD2CtIMtPxPsfXvL6OY3Y3kkZAmF/A==",
      "license": "MIT",
      "dependencies": {
        "flow-enums-runtime": "^0.0.6"
      },
      "engines": {
        "node": "^22.13.0 || ^24.3.0 || >= 26.0.0"
      }
    },
    "node_modules/react-native/node_modules/pretty-format": {
      "version": "29.7.0",
      "resolved": "https://registry.npmjs.org/pretty-format/-/pretty-format-29.7.0.tgz",
      "integrity": "sha512-Pdlw/oPxN+aXdmM9R00JVC9WVFoCLTKJvDVLgmJ+qAffBMxsV85l/Lu7sNx4zSzPyoL2euImuEwHhOXdEgNFZQ==",
      "license": "MIT",
      "dependencies": {
        "@jest/schemas": "^29.6.3",
        "ansi-styles": "^5.0.0",
        "react-is": "^18.0.0"
      },
      "engines": {
        "node": "^14.15.0 || ^16.10.0 || >=18.0.0"
      }
    },
    "node_modules/react-native/node_modules/react-is": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-18.3.1.tgz",
      "integrity": "sha512-/LLMVyas0ljjAtoYiPqYiL8VWXzUUdThrmU5+n20DZv+a+ClRoevUzw5JxU+Ieh5/c87ytoTBV9G1FiKfNJdmg==",
      "license": "MIT"
    },
    "node_modules/react-native/node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/react-native/node_modules/source-map": {
      "version": "0.5.7",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.5.7.tgz",
      "integrity": "sha512-LbrmJOMUSdEVxIKvdcJzQC+nQhe8FUZQTXQy6+I75skNgn3OoQ0DZA8YnFa7gp8tqtL3KPf1kmo0R5DoApeSGQ==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-native/node_modules/ws": {
      "version": "7.5.15",
      "resolved": "https://registry.npmjs.org/ws/-/ws-7.5.15.tgz",
      "integrity": "sha512-BJnqpJuX9+Jc4vWQXoqKT7rjr5k5kc6PfFjtc8MeMgZGRaEBVcMwOpXqh5JIfSnm27PDlllxHggyUvB8CSMM1g==",
      "license": "MIT",
      "engines": {
        "node": ">=8.3.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": "^5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/react-reconciler": {
      "version": "0.34.0",
      "resolved": "https://registry.npmjs.org/react-reconciler/-/react-reconciler-0.34.0.tgz",
      "integrity": "sha512-eVibvB1fc9j5Qf1KRkiM3GzRPBdjg2P6G6QV2f3P6Eb3OGMxRBhdg2rrUwjbV5JrQaJj8nOa8uajmmJA5tJWjQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "scheduler": "^0.28.0"
      },
      "engines": {
        "node": ">=0.10.0"
      },
      "peerDependencies": {
        "react": "^19.3.0"
      }
    },
    "node_modules/react-refresh": {
      "version": "0.14.2",
      "resolved": "https://registry.npmjs.org/react-refresh/-/react-refresh-0.14.2.tgz",
      "integrity": "sha512-jCvmsr+1IUSMUyzOkRcvnVbX3ZYC6g9TDrDbFuFmRDq7PD4yaGbLKNQL6k2jnArV8hjYxh7hVhAZB6s9HDGpZA==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-test-renderer": {
      "version": "19.3.0",
      "resolved": "https://registry.npmjs.org/react-test-renderer/-/react-test-renderer-19.3.0.tgz",
      "integrity": "sha512-AUxgv+hRbqjRgx4xVwiWL6cvDDKPAva1VWLXQIMoevqQn9us//C5TX9LEnBGH47D0zvJpjwjxb1umzgOMvE8Wg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "react-is": "^19.3.0",
        "scheduler": "^0.28.0"
      },
      "peerDependencies": {
        "react": "^19.3.0"
      }
    },
    "node_modules/redent": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/redent/-/redent-3.0.0.tgz",
      "integrity": "sha512-6tDA8g98We0zd0GvVeMT9arEOnTw9qM03L9cJXaCjrip1OO764RDBLBfrB4cwzNGDj5OA5ioymC9GkizgWJDUg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "indent-string": "^4.0.0",
        "strip-indent": "^3.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/regenerate": {
      "version": "1.5.0",
      "resolved": "https://registry.npmjs.org/regenerate/-/regenerate-1.5.0.tgz",
      "integrity": "sha512-1s+CxXjJ71i7LNVy8nYwg47XV4y6lAnOEhsMtSKq3WpmPfhl9LuKlTqKIn/3yUpE8lBz+W+TT88Bxyhnr0U4yw==",
      "license": "MIT"
    },
    "node_modules/regenerate-unicode-properties": {
      "version": "10.3.0",
      "resolved": "https://registry.npmjs.org/regenerate-unicode-properties/-/regenerate-unicode-properties-10.3.0.tgz",
      "integrity": "sha512-9ns8odR8e9q3otKeHj3DE80jZYKg6zVeZKE+zQmRKXFoVUcuiTGeO6iusDhPRoIQQPVPRvH+SfBhrTud4eczuw==",
      "license": "MIT",
      "dependencies": {
        "regenerate": "^1.4.2"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/regenerator-runtime": {
      "version": "0.13.11",
      "resolved": "https://registry.npmjs.org/regenerator-runtime/-/regenerator-runtime-0.13.11.tgz",
      "integrity": "sha512-kY1AZVr2Ra+t+piVaJ4gxaFaReZVH40AKNo7UCX6W+dEwBo/2oZJzqfuN1qLq1oL45o56cPaTXELwrTh8Fpggg==",
      "license": "MIT"
    },
    "node_modules/regexpu-core": {
      "version": "6.6.0",
      "resolved": "https://registry.npmjs.org/regexpu-core/-/regexpu-core-6.6.0.tgz",
      "integrity": "sha512-GodY2m40pbFgnhR1Blr1uAJd1S0rmqeRA5tFxb4dwHb3bLoU7P+cOQzy30tqVMkY6AqGO7crQp4f1OxggfTlKQ==",
      "license": "MIT",
      "dependencies": {
        "regenerate": "^1.5.0",
        "regenerate-unicode-properties": "^10.3.0",
        "regjsgen": "^0.9.0",
        "regjsparser": "^1.0.1",
        "unicode-match-property-ecmascript": "^2.0.0",
        "unicode-match-property-value-ecmascript": "^2.2.1"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/regjsgen": {
      "version": "0.9.0",
      "resolved": "https://registry.npmjs.org/regjsgen/-/regjsgen-0.9.0.tgz",
      "integrity": "sha512-pwLZFojXYxEAHCEolXbCHyNOzg/9aDFwdJsMLZOoodsozl6MvIIj75/g0tHk0yyxmu5Fc+1dusy/MyJC4VwD/g==",
      "license": "MIT"
    },
    "node_modules/regjsparser": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/regjsparser/-/regjsparser-1.0.2.tgz",
      "integrity": "sha512-OP1rehDc1Ax1syIKcdPhl7ghmqwDIQ3TD8sTgE6ukKG+K1Z2Nj4twtKQmVwNiqjaLrk9rQTNSoK1iMSssxJ9CA==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "jsesc": "~3.1.0"
      },
      "bin": {
        "regjsparser": "bin/parser"
      }
    },
    "node_modules/require-directory": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/require-directory/-/require-directory-2.1.1.tgz",
      "integrity": "sha512-fGxEI7+wsG9xrvdjsrlmL22OMTTiHRwAMroiEeMgq8gzoLC/PQr7RsRDSTLUg/bZAZtF+TVIkHc6/4RIKrui+Q==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/resolve": {
      "version": "1.22.14",
      "resolved": "https://registry.npmjs.org/resolve/-/resolve-1.22.14.tgz",
      "integrity": "sha512-1ZjYvR9sbkiwC5+9QHetqW5HmA2pHRMaoupD01t2HlYnV/vydC2zPwLixhsMieSWVZt0JJRg5LVIk0Ow1D/TrA==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "is-core-module": "^2.18.0",
        "path-parse": "^1.0.7",
        "supports-preserve-symlinks-flag": "^1.0.0"
      },
      "bin": {
        "resolve": "bin/resolve"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/resolve-cwd": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/resolve-cwd/-/resolve-cwd-3.0.0.tgz",
      "integrity": "sha512-OrZaX2Mb+rJCpH/6CpSqt9xFVpN++x01XnN2ie9g6P5/3xelLAkXWVADpdz1IHD/KFfEXyE6V0U01OQ3UO2rEg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "resolve-from": "^5.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/resolve-from": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/resolve-from/-/resolve-from-5.0.0.tgz",
      "integrity": "sha512-qYg9KP24dD5qka9J47d0aVky0N+b4fTU89LN9iDnjB5waksiC49rvMB0PrUJQGoTmH50XPiqOvAjDfaijGxYZw==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/resolve-workspace-root": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/resolve-workspace-root/-/resolve-workspace-root-2.0.1.tgz",
      "integrity": "sha512-nR23LHAvaI6aHtMg6RWoaHpdR4D881Nydkzi2CixINyg9T00KgaJdJI6Vwty+Ps8WLxZHuxsS0BseWjxSA4C+w==",
      "license": "MIT"
    },
    "node_modules/restore-cursor": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/restore-cursor/-/restore-cursor-2.0.0.tgz",
      "integrity": "sha512-6IzJLuGi4+R14vwagDHX+JrXmPVtPpn4mffDJ1UdR7/Edm87fl6yi8mMBIVvFtJaNTUvjughmW4hwLhRG7gC1Q==",
      "license": "MIT",
      "dependencies": {
        "onetime": "^2.0.0",
        "signal-exit": "^3.0.2"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/restore-cursor/node_modules/mimic-fn": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/mimic-fn/-/mimic-fn-1.2.0.tgz",
      "integrity": "sha512-jf84uxzwiuiIVKiOLpfYk7N46TSy8ubTonmneY9vrpHNAnp0QBt2BxWV9dO3/j+BoVAb+a5G6YDPW3M5HOdMWQ==",
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/restore-cursor/node_modules/onetime": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/onetime/-/onetime-2.0.1.tgz",
      "integrity": "sha512-oyyPpiMaKARvvcgip+JV+7zci5L8D1W9RZIz2l1o08AM3pfspitVWnPt3mzHcBPp12oYMTy0pqrFs/C+m3EwsQ==",
      "license": "MIT",
      "dependencies": {
        "mimic-fn": "^1.0.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/rrweb-cssom": {
      "version": "0.8.0",
      "resolved": "https://registry.npmjs.org/rrweb-cssom/-/rrweb-cssom-0.8.0.tgz",
      "integrity": "sha512-guoltQEx+9aMf2gDZ0s62EcV8lsXR+0w8915TC3ITdn2YueuNjdAYh/levpU9nFaoChh9RUS5ZdQMrKfVEN9tw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/safe-buffer": {
      "version": "5.2.1",
      "resolved": "https://registry.npmjs.org/safe-buffer/-/safe-buffer-5.2.1.tgz",
      "integrity": "sha512-rp3So07KcdmmKbGvgaNxQSJr7bGVSVk5S9Eq1F+ppbRo70+YeaDxkw5Dd8NPN+GD6bjnYm2VuPuCXmpuYvmCXQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/safer-buffer": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/safer-buffer/-/safer-buffer-2.1.2.tgz",
      "integrity": "sha512-YZo3K82SD7Riyi0E1EQPojLz7kpepnSQI9IyPbHHg1XXXevb5dJI7tpyN2ADxGcQbHG7vcyRHk0cbwqcQriUtg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/sandbox-cli-detector": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/sandbox-cli-detector/-/sandbox-cli-detector-0.2.0.tgz",
      "integrity": "sha512-4lyHX0ZU0AZKwjgZ1InxZAa3PNpyEb8rOQ+Zss1ReYmhNzW0Q+h1zE5nvniXN0HaAWZaZE1zgVNEirb0R7LmNg==",
      "license": "MIT",
      "bin": {
        "sandbox-cli-detector": "dist/cli.js"
      },
      "engines": {
        "node": ">=18.18"
      }
    },
    "node_modules/sax": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/sax/-/sax-2.0.0.tgz",
      "integrity": "sha512-/uNnF3CshqWeVUk22AKAqN8GSYZL0zUX8dO1IB3GaR+cBHQjCMf41GoQWXX0HIKvUK4AxLhcsY6EYxOVxSzIfg==",
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": ">=22"
      }
    },
    "node_modules/saxes": {
      "version": "6.0.0",
      "resolved": "https://registry.npmjs.org/saxes/-/saxes-6.0.0.tgz",
      "integrity": "sha512-xAg7SOnEhrm5zI3puOOKyy1OMcMlIJZYNJY7xLBwSze0UjhPLnWfj2GF2EpT0jmzaJKIWKHLsaSSajf35bcYnA==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "xmlchars": "^2.2.0"
      },
      "engines": {
        "node": ">=v12.22.7"
      }
    },
    "node_modules/scheduler": {
      "version": "0.28.0",
      "resolved": "https://registry.npmjs.org/scheduler/-/scheduler-0.28.0.tgz",
      "integrity": "sha512-juorfCmIkIw8tT+p5BXSm6PJjQF/ycEYmKyzURCIt/RaZIhL+PulbQ9Yu2z1HdOJDdqDTlxA1+xKBmHXJsczAw==",
      "license": "MIT"
    },
    "node_modules/semver": {
      "version": "6.3.2",
      "resolved": "https://registry.npmjs.org/semver/-/semver-6.3.2.tgz",
      "integrity": "sha512-GYrCADwpu6yV5OAvchkQ27Z5wwMxWAEMg5NNWjyHh/5DboFFqbdbvYNIvZouQpxXyeMPoTOh0vdPYKlf0ZswdQ==",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      }
    },
    "node_modules/send": {
      "version": "0.19.2",
      "resolved": "https://registry.npmjs.org/send/-/send-0.19.2.tgz",
      "integrity": "sha512-VMbMxbDeehAxpOtWJXlcUS5E8iXh6QmN+BkRX1GARS3wRaXEEgzCcB10gTQazO42tpNIya8xIyNx8fll1OFPrg==",
      "license": "MIT",
      "dependencies": {
        "debug": "2.6.9",
        "depd": "2.0.0",
        "destroy": "1.2.0",
        "encodeurl": "~2.0.0",
        "escape-html": "~1.0.3",
        "etag": "~1.8.1",
        "fresh": "~0.5.2",
        "http-errors": "~2.0.1",
        "mime": "1.6.0",
        "ms": "2.1.3",
        "on-finished": "~2.4.1",
        "range-parser": "~1.2.1",
        "statuses": "~2.0.2"
      },
      "engines": {
        "node": ">= 0.8.0"
      }
    },
    "node_modules/send/node_modules/debug": {
      "version": "2.6.9",
      "resolved": "https://registry.npmjs.org/debug/-/debug-2.6.9.tgz",
      "integrity": "sha512-bC7ElrdJaJnPbAP+1EotYvqZsb3ecl5wi6Bfi6BJTUcNowp6cvspg0jXznRTKDjm/E7AdgFBVeAPVMNcKGsHMA==",
      "license": "MIT",
      "dependencies": {
        "ms": "2.0.0"
      }
    },
    "node_modules/send/node_modules/debug/node_modules/ms": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.0.0.tgz",
      "integrity": "sha512-Tpp60P6IUJDTuOq/5Z8cdskzJujfwqfOTkrwIwj7IRISpnkJnT6SyJ4PCPnGMoFjC9ddhal5KVIYtAt97ix05A==",
      "license": "MIT"
    },
    "node_modules/send/node_modules/encodeurl": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/encodeurl/-/encodeurl-2.0.3.tgz",
      "integrity": "sha512-mIteYONiEfc4xWf2F1WXovh1c8npzS00vNeiUPdwFF+QlVJni+gNvpQltLMQhob8rew/bWWc/bGTuUr0EUGt0w==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/send/node_modules/on-finished": {
      "version": "2.4.2",
      "resolved": "https://registry.npmjs.org/on-finished/-/on-finished-2.4.2.tgz",
      "integrity": "sha512-ATWUv387i+nLD49EiDoOft5scf32Vsdz3ktrQJG9bi7jRFmaXTssvyvj1EmeKVVgvesbqUtvQQvaS2TpTukAZQ==",
      "license": "MIT",
      "dependencies": {
        "ee-first": "1.1.1"
      },
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/send/node_modules/statuses": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/statuses/-/statuses-2.0.2.tgz",
      "integrity": "sha512-DvEy55V3DB7uknRo+4iOGT5fP1slR8wQohVdknigZPMpMstaKJQWhwiYBACJE3Ul2pTnATihhBYnRhZQHGBiRw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/serialize-error": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/serialize-error/-/serialize-error-2.1.0.tgz",
      "integrity": "sha512-ghgmKt5o4Tly5yEG/UJp8qTd0AN7Xalw4XBtDEKP655B699qMEtra1WlXeE6WIvdEG481JvRxULKsInq/iNysw==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/serve-static": {
      "version": "1.16.3",
      "resolved": "https://registry.npmjs.org/serve-static/-/serve-static-1.16.3.tgz",
      "integrity": "sha512-x0RTqQel6g5SY7Lg6ZreMmsOzncHFU7nhnRWkKgWuMTu5NN0DR5oruckMqRvacAN9d5w6ARnRBXl9xhDCgfMeA==",
      "license": "MIT",
      "dependencies": {
        "encodeurl": "~2.0.0",
        "escape-html": "~1.0.3",
        "parseurl": "~1.3.3",
        "send": "~0.19.1"
      },
      "engines": {
        "node": ">= 0.8.0"
      }
    },
    "node_modules/serve-static/node_modules/encodeurl": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/encodeurl/-/encodeurl-2.0.3.tgz",
      "integrity": "sha512-mIteYONiEfc4xWf2F1WXovh1c8npzS00vNeiUPdwFF+QlVJni+gNvpQltLMQhob8rew/bWWc/bGTuUr0EUGt0w==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/server-only": {
      "version": "0.0.1",
      "resolved": "https://registry.npmjs.org/server-only/-/server-only-0.0.1.tgz",
      "integrity": "sha512-qepMx2JxAa5jjfzxG79yPPq+8BuFToHd1hm7kI+Z4zAq1ftQiP7HcxMhDDItrbtwVeLg/cY2JnKnrcFkmiswNA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/setprototypeof": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/setprototypeof/-/setprototypeof-1.2.0.tgz",
      "integrity": "sha512-E5LDX7Wrp85Kil5bhZv46j8jOeboKq5JMmYM3gVGdGH8xFpPWXUMsNrlODCrkoxMEeNi/XZIwuRvY4XNwYMJpw==",
      "license": "ISC"
    },
    "node_modules/sf-symbols-typescript": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/sf-symbols-typescript/-/sf-symbols-typescript-2.2.0.tgz",
      "integrity": "sha512-TPbeg0b7ylrswdGCji8FRGFAKuqbpQlLbL8SOle3j1iHSs5Ob5mhvMAxWN2UItOjgALAB5Zp3fmMfj8mbWvXKw==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/shebang-command": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/shebang-command/-/shebang-command-2.0.0.tgz",
      "integrity": "sha512-kHxr2zZpYtdmrN1qDjrrX/Z1rR1kG8Dx+gkpK1G4eXmvXswmcE1hTWBWYUzlraYw1/yZp6YuDY77YtvbN0dmDA==",
      "license": "MIT",
      "dependencies": {
        "shebang-regex": "^3.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/shebang-regex": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/shebang-regex/-/shebang-regex-3.0.0.tgz",
      "integrity": "sha512-7++dFhtcx3353uBaq8DDR4NuxBetBzC7ZQOhmTQInHEd6bSrXdiEyzCvG07Z44UYdLShWUyXt5M/yhz8ekcb1A==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/shell-quote": {
      "version": "1.12.0",
      "resolved": "https://registry.npmjs.org/shell-quote/-/shell-quote-1.12.0.tgz",
      "integrity": "sha512-PcByqNyT/38F2kDNi006HAMRJaULuBzq/FOsw3qdZvX/GA9W/jamDaRskgHjubHiftXK5sIFxLNkvrXUwcof6Q==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/signal-exit": {
      "version": "3.0.7",
      "resolved": "https://registry.npmjs.org/signal-exit/-/signal-exit-3.0.7.tgz",
      "integrity": "sha512-wnD2ZE+l+SPC/uoS0vXeE9L1+0wuaMqKlfz9AMUo38JsyLSBWSFcHR1Rri62LZc12vLr1gb3jl7iwQhgwpAbGQ==",
      "license": "ISC"
    },
    "node_modules/simple-plist": {
      "version": "1.3.1",
      "resolved": "https://registry.npmjs.org/simple-plist/-/simple-plist-1.3.1.tgz",
      "integrity": "sha512-iMSw5i0XseMnrhtIzRb7XpQEXepa9xhWxGUojHBL43SIpQuDQkh3Wpy67ZbDzZVr6EKxvwVChnVpdl8hEVLDiw==",
      "license": "MIT",
      "dependencies": {
        "bplist-creator": "0.1.0",
        "bplist-parser": "0.3.1",
        "plist": "^3.0.5"
      }
    },
    "node_modules/simple-swizzle": {
      "version": "0.2.4",
      "resolved": "https://registry.npmjs.org/simple-swizzle/-/simple-swizzle-0.2.4.tgz",
      "integrity": "sha512-nAu1WFPQSMNr2Zn9PGSZK9AGn4t/y97lEm+MXTtUDwfP0ksAIX4nO+6ruD9Jwut4C49SB1Ws+fbXsm/yScWOHw==",
      "license": "MIT",
      "dependencies": {
        "is-arrayish": "^0.3.1"
      }
    },
    "node_modules/simple-swizzle/node_modules/is-arrayish": {
      "version": "0.3.4",
      "resolved": "https://registry.npmjs.org/is-arrayish/-/is-arrayish-0.3.4.tgz",
      "integrity": "sha512-m6UrgzFVUYawGBh1dUsWR5M2Clqic9RVXC/9f8ceNlv2IcO9j9J/z8UoCLPqtsPBFNzEpfR3xftohbfqDx8EQA==",
      "license": "MIT"
    },
    "node_modules/sisteransi": {
      "version": "1.0.5",
      "resolved": "https://registry.npmjs.org/sisteransi/-/sisteransi-1.0.5.tgz",
      "integrity": "sha512-bLGGlR1QxBcynn2d5YmDX4MGjlZvy2MRBDRNHLJ8VI6l6+9FUiyTFNJ0IveOSP0bcXgVDPRcfGqA0pjaqUpfVg==",
      "license": "MIT"
    },
    "node_modules/slash": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/slash/-/slash-3.0.0.tgz",
      "integrity": "sha512-g9Q1haeby36OSStwb4ntCGGGaKsaVSjQ68fBxoQcutl5fS1vuY18H3wSt3jFyFtrkx+Kz0V1G85A4MyAdDMi2Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/slugify": {
      "version": "1.6.9",
      "resolved": "https://registry.npmjs.org/slugify/-/slugify-1.6.9.tgz",
      "integrity": "sha512-vZ7rfeehZui7wQs438JXBckYLkIIdfHOXsaVEUMyS5fHo1483l1bMdo0EDSWYclY0yZKFOipDy4KHuKs6ssvdg==",
      "license": "MIT",
      "engines": {
        "node": ">=8.0.0"
      }
    },
    "node_modules/source-map": {
      "version": "0.6.1",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.6.1.tgz",
      "integrity": "sha512-UjgapumWlbMhkBgzT7Ykc5YXUT46F0iKu8SGXq0bcwP5dz/h0Plj6enJqjz1Zbq2l5WaqYnrVbwWOWMyF3F47g==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/source-map-js": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.3.0.tgz",
      "integrity": "sha512-pdUVfIWcK0kCgK831ibqkZDcL7I9zljjOu0TQFnA+fiQ6y1CYqYB7RkTOHHO45FGMg5P/Mvk/+4ToQ7gAYAL5Q==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/sprintf-js": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/sprintf-js/-/sprintf-js-1.0.3.tgz",
      "integrity": "sha512-D9cPgkvLlV3t3IzL0D0YLvGA9Ahk4PcvVwUbN0dSGr1aP0Nrt4AEnTUbuGvquEC0mA64Gqt1fzirlRs5ibXx8g==",
      "dev": true,
      "license": "BSD-3-Clause"
    },
    "node_modules/stack-generator": {
      "version": "2.0.10",
      "resolved": "https://registry.npmjs.org/stack-generator/-/stack-generator-2.0.10.tgz",
      "integrity": "sha512-mwnua/hkqM6pF4k8SnmZ2zfETsRUpWXREfA/goT8SLCV4iOFa4bzOX2nDipWAZFPTjLvQB82f5yaodMVhK0yJQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "stackframe": "^1.3.4"
      }
    },
    "node_modules/stack-utils": {
      "version": "2.0.6",
      "resolved": "https://registry.npmjs.org/stack-utils/-/stack-utils-2.0.6.tgz",
      "integrity": "sha512-XlkWvfIm6RmsWtNJx+uqtKLS8eqFbxUg0ZzLXqY0caEy9l7hruX8IpiDnjsLavoBgqCCR71TqWO8MaXYheJ3RQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "escape-string-regexp": "^2.0.0"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/stack-utils/node_modules/escape-string-regexp": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/escape-string-regexp/-/escape-string-regexp-2.0.0.tgz",
      "integrity": "sha512-UpzcLCXolUWcNu5HtVMHYdXJjArjsF9C0aNnquZYY4uW/Vu0miy5YoWvbV345HauVvcAUnpRuhMMcqTcGOY2+w==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/stackframe": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/stackframe/-/stackframe-1.3.4.tgz",
      "integrity": "sha512-oeVtt7eWQS+Na6F//S4kJ2K2VbRlS9D43mAlMyVpVWovy9o+jfgH8O9agzANzaiLjclA0oYzUXEM4PurhSUChw==",
      "license": "MIT"
    },
    "node_modules/stacktrace-gps": {
      "version": "3.1.2",
      "resolved": "https://registry.npmjs.org/stacktrace-gps/-/stacktrace-gps-3.1.2.tgz",
      "integrity": "sha512-GcUgbO4Jsqqg6RxfyTHFiPxdPqF+3LFmQhm7MgCuYQOYuWyqxo5pwRPz5d/u6/WYJdEnWfK4r+jGbyD8TSggXQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "source-map": "0.5.6",
        "stackframe": "^1.3.4"
      }
    },
    "node_modules/stacktrace-gps/node_modules/source-map": {
      "version": "0.5.6",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.5.6.tgz",
      "integrity": "sha512-MjZkVp0NHr5+TPihLcadqnlVoGIoWo4IBHptutGh9wI3ttUYvCG26HkSuDi+K6lsZ25syXJXcctwgyVCt//xqA==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/stacktrace-js": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/stacktrace-js/-/stacktrace-js-2.0.2.tgz",
      "integrity": "sha512-Je5vBeY4S1r/RnLydLl0TBTi3F2qdfWmYsGvtfZgEI+SCprPppaIhQf5nGcal4gI4cGpCV/duLcAzT1np6sQqg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "error-stack-parser": "^2.0.6",
        "stack-generator": "^2.0.5",
        "stacktrace-gps": "^3.0.4"
      }
    },
    "node_modules/stacktrace-parser": {
      "version": "0.1.11",
      "resolved": "https://registry.npmjs.org/stacktrace-parser/-/stacktrace-parser-0.1.11.tgz",
      "integrity": "sha512-WjlahMgHmCJpqzU8bIBy4qtsZdU9lRlcZE3Lvyej6t4tuOuv1vk57OW3MBrj6hXBFx/nNoC9MPMTcr5YA7NQbg==",
      "license": "MIT",
      "dependencies": {
        "type-fest": "^0.7.1"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/stacktrace-parser/node_modules/type-fest": {
      "version": "0.7.1",
      "resolved": "https://registry.npmjs.org/type-fest/-/type-fest-0.7.1.tgz",
      "integrity": "sha512-Ne2YiiGN8bmrmJJEuTWTLJR32nh/JdL1+PSicowtNb0WFpn59GK8/lfD61bVtzguz7b3PBt74nxpv/Pw5po5Rg==",
      "license": "(MIT OR CC0-1.0)",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/standard-navigation": {
      "version": "0.0.9",
      "resolved": "https://registry.npmjs.org/standard-navigation/-/standard-navigation-0.0.9.tgz",
      "integrity": "sha512-wPyhORF3kazxGp2lOOBrx5fFPzUNp3psBrKzkSrJRhs8/bk6gjjVrHq5mjz+4FBA9CfFl2zoxiirgEhqv4NOsw==",
      "license": "MIT",
      "peerDependencies": {
        "react": "*"
      }
    },
    "node_modules/statuses": {
      "version": "1.5.0",
      "resolved": "https://registry.npmjs.org/statuses/-/statuses-1.5.0.tgz",
      "integrity": "sha512-OpZ3zP+jT1PI7I8nemJX4AKmAX070ZkYPVWV/AaKTJl+tXCTGyVdC1a4SL8RUQYEwk/f34ZX8UTykN68FwrqAA==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/stream-buffers": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/stream-buffers/-/stream-buffers-2.2.0.tgz",
      "integrity": "sha512-uyQK/mx5QjHun80FLJTfaWE7JtwfRMKBLkMne6udYOmvH0CawotVa7TfgYHzAnpphn4+TweIx1QKMnRIbipmUg==",
      "license": "Unlicense",
      "engines": {
        "node": ">= 0.10.0"
      }
    },
    "node_modules/string-length": {
      "version": "4.0.2",
      "resolved": "https://registry.npmjs.org/string-length/-/string-length-4.0.2.tgz",
      "integrity": "sha512-+l6rNN5fYHNhZZy41RXsYptCjA2Igmq4EG7kZAYFQI1E1VTXarr6ZPXBg6eq7Y6eK4FEhY6AJlyuFIb/v/S0VQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "char-regex": "^1.0.2",
        "strip-ansi": "^6.0.0"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/string-width": {
      "version": "4.2.3",
      "resolved": "https://registry.npmjs.org/string-width/-/string-width-4.2.3.tgz",
      "integrity": "sha512-wKyQRQpjJ0sIp62ErSZdGsjMJWsap5oRNihHhu6G7JVO/9jIB6UyevL+tXuOqrng8j/cxKTWyWUwvSTriiZz/g==",
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^8.0.0",
        "is-fullwidth-code-point": "^3.0.0",
        "strip-ansi": "^6.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/string-width-cjs": {
      "name": "string-width",
      "version": "4.2.3",
      "resolved": "https://registry.npmjs.org/string-width/-/string-width-4.2.3.tgz",
      "integrity": "sha512-wKyQRQpjJ0sIp62ErSZdGsjMJWsap5oRNihHhu6G7JVO/9jIB6UyevL+tXuOqrng8j/cxKTWyWUwvSTriiZz/g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^8.0.0",
        "is-fullwidth-code-point": "^3.0.0",
        "strip-ansi": "^6.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-ansi": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-6.0.1.tgz",
      "integrity": "sha512-Y38VPSHcqkFrCpFnQ9vuSXmquuv5oXOKpGeT6aGrr3o3Gc9AlVa6JBfUSOCnbxGGZF+/0ooI7KrPuUSztUdU5A==",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-ansi-cjs": {
      "name": "strip-ansi",
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-6.0.1.tgz",
      "integrity": "sha512-Y38VPSHcqkFrCpFnQ9vuSXmquuv5oXOKpGeT6aGrr3o3Gc9AlVa6JBfUSOCnbxGGZF+/0ooI7KrPuUSztUdU5A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-bom": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/strip-bom/-/strip-bom-4.0.0.tgz",
      "integrity": "sha512-3xurFv5tEgii33Zi8Jtp55wEIILR9eh34FAW00PZf+JnSsTmV/ioewSgQl97JHvgjoRGwPShsWm+IdrxB35d0w==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-final-newline": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/strip-final-newline/-/strip-final-newline-2.0.0.tgz",
      "integrity": "sha512-BrpvfNAE3dcvq7ll3xVumzjKjZQ5tI1sEUIKr3Uoks0XUl45St3FlatVqef9prk4jRDzhW6WZg+3bk93y6pLjA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/strip-indent": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/strip-indent/-/strip-indent-3.0.0.tgz",
      "integrity": "sha512-laJTa3Jb+VQpaC6DseHhF7dXVqHTfJPCRDaEbid/drOhgitgYku/letMUqOXFoWV0zIIUbjpdH2t+tYj4bQMRQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "min-indent": "^1.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-json-comments": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/strip-json-comments/-/strip-json-comments-3.1.1.tgz",
      "integrity": "sha512-6fPc+R4ihwqP6N/aIv2f1gMH8lOVtWQHoqC4yK6oSDVVocumAsfCqjkXnqiYMhmMwS/mEHLp7Vehlt3ql6lEig==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/structured-headers": {
      "version": "0.4.1",
      "resolved": "https://registry.npmjs.org/structured-headers/-/structured-headers-0.4.1.tgz",
      "integrity": "sha512-0MP/Cxx5SzeeZ10p/bZI0S6MpgD+yxAhi1BOQ34jgnMXsCq3j1t6tQnZu+KdlL7dvJTLT3g9xN8tl10TqgFMcg==",
      "license": "MIT"
    },
    "node_modules/supports-color": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-7.2.0.tgz",
      "integrity": "sha512-qpCAvRl9stuOHveKsn7HncJRvv501qIacKzQlO/+Lwxc9+0q2wLyv4Dfvt80/DPn2pqOBsJdDiogXGR9+OvwRw==",
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/supports-hyperlinks": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/supports-hyperlinks/-/supports-hyperlinks-2.3.0.tgz",
      "integrity": "sha512-RpsAZlpWcDwOPQA22aCH4J0t7L8JmAvsCxfOSEwm7cQs3LshN36QaTkwd70DnBOXDWGssw2eUoc8CaRWT0XunA==",
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0",
        "supports-color": "^7.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/supports-preserve-symlinks-flag": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/supports-preserve-symlinks-flag/-/supports-preserve-symlinks-flag-1.0.0.tgz",
      "integrity": "sha512-ot0WnXS9fgdkgIcePe6RHNk1WA8+muPa6cSjeR3V8K27q9BB1rTE3R1p7Hv0z1ZyAc8s6Vvv8DIyWf681MAt0w==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/symbol-tree": {
      "version": "3.2.4",
      "resolved": "https://registry.npmjs.org/symbol-tree/-/symbol-tree-3.2.4.tgz",
      "integrity": "sha512-9QNk5KwDF+Bvz+PyObkmSYjI5ksVUYtjW7AU22r2NKcfLJcXp96hkDWU3+XndOsUb+AQ9QhfzfCT2O+CNWT5Tw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/synckit": {
      "version": "0.11.13",
      "resolved": "https://registry.npmjs.org/synckit/-/synckit-0.11.13.tgz",
      "integrity": "sha512-eNRKgb3z66Yp3D2CixVujOUvXLFUTij/zVnV8KRyvFdQwpz7I5DS8UfRkTeLzb64u+dkzDSdelE24izu+zSSUg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@pkgr/core": "^0.3.6"
      },
      "engines": {
        "node": "^14.18.0 || >=16.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/synckit"
      }
    },
    "node_modules/terminal-link": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/terminal-link/-/terminal-link-2.1.1.tgz",
      "integrity": "sha512-un0FmiRUQNr5PJqy9kP7c40F5BOfpGlYTrxonDChEZB7pzZxRNp/bt+ymiy9/npwXya9KH99nJ/GXFIiUkYGFQ==",
      "license": "MIT",
      "dependencies": {
        "ansi-escapes": "^4.2.1",
        "supports-hyperlinks": "^2.0.0"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/terser": {
      "version": "5.51.4",
      "resolved": "https://registry.npmjs.org/terser/-/terser-5.51.4.tgz",
      "integrity": "sha512-VPi1CkDvCWLGUVIToctNBG+NdHbSXwOPjHJnQ3pdB0XknaldnI76wSkAFOGxV2ZdkzOP5d6gpQ5c58XvDghRvw==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "@jridgewell/source-map": "^0.3.3",
        "acorn": "^8.15.0",
        "commander": "^2.20.0",
        "source-map-support": "~0.5.20"
      },
      "bin": {
        "terser": "bin/terser"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/terser/node_modules/commander": {
      "version": "2.20.3",
      "resolved": "https://registry.npmjs.org/commander/-/commander-2.20.3.tgz",
      "integrity": "sha512-GpVkmM8vF2vQUkj2LvZmD35JxeJOLCwJ9cUkugyk2nuhbv3+mJvpLYYt+0+USMxE+oj+ey/lJEnhZw75x/OMcQ==",
      "license": "MIT"
    },
    "node_modules/terser/node_modules/source-map-support": {
      "version": "0.5.21",
      "resolved": "https://registry.npmjs.org/source-map-support/-/source-map-support-0.5.21.tgz",
      "integrity": "sha512-uBHU3L3czsIyYXKX88fdrGovxdSCoTGDRZ6SYXtSRxLZUzHg5P/66Ht6uoUlHu9EZod+inXhKo3qQgwXUT/y1w==",
      "license": "MIT",
      "dependencies": {
        "buffer-from": "^1.0.0",
        "source-map": "^0.6.0"
      }
    },
    "node_modules/test-exclude": {
      "version": "6.0.0",
      "resolved": "https://registry.npmjs.org/test-exclude/-/test-exclude-6.0.0.tgz",
      "integrity": "sha512-cAGWPIyOHU6zlmg88jwm7VRyXnMN7iV68OGAbYDk/Mh/xC/pzVPlQtY6ngoIH/5/tciuhGfvESU8GrHrcxD56w==",
      "dev": true,
      "license": "ISC",
      "peer": true,
      "dependencies": {
        "@istanbuljs/schema": "^0.1.2",
        "glob": "^7.1.4",
        "minimatch": "^3.0.4"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/test-exclude/node_modules/balanced-match": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz",
      "integrity": "sha512-3oSeUO0TMV67hN1AmbXsK4yaqU7tjiHlbxRDZOpH0KW9+CeX4bRAaX0Anxt0tx2MrpRpWwQaPwIlISEJhYU5Pw==",
      "dev": true,
      "license": "MIT",
      "peer": true
    },
    "node_modules/test-exclude/node_modules/brace-expansion": {
      "version": "1.1.22",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-1.1.22.tgz",
      "integrity": "sha512-CKLDTuSsN0+r1ThM0WkzzBI7dnPI6xEGfa/JnVYIK9JNBA1N1NyPwXVHor//NKD/y3sDxp764sZdLhFK7pH8XQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "balanced-match": "^1.0.0",
        "concat-map": "0.0.1"
      }
    },
    "node_modules/test-exclude/node_modules/minimatch": {
      "version": "3.1.5",
      "resolved": "https://registry.npmjs.org/minimatch/-/minimatch-3.1.5.tgz",
      "integrity": "sha512-VgjWUsnnT6n+NUk6eZq77zeFdpW2LWDzP6zFGrCbHXiYNul5Dzqk2HHQ5uFH2DNW5Xbp8+jVzaeNt94ssEEl4w==",
      "dev": true,
      "license": "ISC",
      "peer": true,
      "dependencies": {
        "brace-expansion": "^1.1.7"
      },
      "engines": {
        "node": "*"
      }
    },
    "node_modules/test-renderer": {
      "version": "1.3.3",
      "resolved": "https://registry.npmjs.org/test-renderer/-/test-renderer-1.3.3.tgz",
      "integrity": "sha512-iQeneUQbkrebpBvJotJMhPKYuRyxyTm1m5iMPSfeimlNgiS3rG4F3xRKSHyXmcw7BjNjGMZmB8SY5V3bnw00pw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/react-reconciler": "~0.34.1",
        "react-reconciler": "~0.34.0"
      },
      "engines": {
        "node": ">=22"
      },
      "peerDependencies": {
        "react": "^19.0.0"
      }
    },
    "node_modules/throat": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/throat/-/throat-5.0.0.tgz",
      "integrity": "sha512-fcwX4mndzpLQKBS1DVYhGAcYaYt7vsHNIvQV+WXMvnow5cgjPphq5CaayLaGsjRdSCKZFNGt7/GYAuXaNOiYCA==",
      "license": "MIT"
    },
    "node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/tldts": {
      "version": "6.1.86",
      "resolved": "https://registry.npmjs.org/tldts/-/tldts-6.1.86.tgz",
      "integrity": "sha512-WMi/OQ2axVTf/ykqCQgXiIct+mSQDFdH2fkwhPwgEwvJ1kSzZRiinb0zF2Xb8u4+OqPChmyI6MEu4EezNJz+FQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "tldts-core": "^6.1.86"
      },
      "bin": {
        "tldts": "bin/cli.js"
      }
    },
    "node_modules/tldts-core": {
      "version": "6.1.86",
      "resolved": "https://registry.npmjs.org/tldts-core/-/tldts-core-6.1.86.tgz",
      "integrity": "sha512-Je6p7pkk+KMzMv2XXKmAE3McmolOQFdxkKw0R8EYNr7sELW46JqnNeTX8ybPiQgvg1ymCoF8LXs5fzFaZvJPTA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/tmpl": {
      "version": "1.0.5",
      "resolved": "https://registry.npmjs.org/tmpl/-/tmpl-1.0.5.tgz",
      "integrity": "sha512-3f0uOEAQwIqGuWW2MVzYg8fV/QNnc/IpuJNG837rLuczAaLVHslWHZQj4IGiEl5Hs3kkbhwL9Ab7Hrsmuj+Smw==",
      "dev": true,
      "license": "BSD-3-Clause",
      "peer": true
    },
    "node_modules/to-regex-range": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/to-regex-range/-/to-regex-range-5.0.1.tgz",
      "integrity": "sha512-65P7iz6X5yEr1cwcgvQxbbIw7Uk3gOy5dIdtZ4rDveLqhrdJP+Li/Hx6tyK0NEb+2GCyneCMJiGqrADCSNk8sQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "is-number": "^7.0.0"
      },
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/toidentifier": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/toidentifier/-/toidentifier-1.0.1.tgz",
      "integrity": "sha512-o5sSPKEkg/DIQNmH43V0/uerLrpzVedkUh8tGNvaeXpfpuwjKenlSox/2O/BTlZUtEe+JG7s5YhEz608PlAHRA==",
      "license": "MIT",
      "engines": {
        "node": ">=0.6"
      }
    },
    "node_modules/toqr": {
      "version": "0.1.1",
      "resolved": "https://registry.npmjs.org/toqr/-/toqr-0.1.1.tgz",
      "integrity": "sha512-FWAPzCIHZHnrE/5/w9MPk0kK25hSQSH2IKhYh9PyjS3SG/+IEMvlwIHbhz+oF7xl54I+ueZlVnMjyzdSwLmAwA==",
      "license": "MIT"
    },
    "node_modules/tough-cookie": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/tough-cookie/-/tough-cookie-5.1.2.tgz",
      "integrity": "sha512-FVDYdxtnj0G6Qm/DhNPSb8Ju59ULcup3tuJxkFb5K8Bv2pUXILbf0xZWU8PX8Ov19OXljbUyveOFwRMwkXzO+A==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "tldts": "^6.1.32"
      },
      "engines": {
        "node": ">=16"
      }
    },
    "node_modules/tr46": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/tr46/-/tr46-5.1.1.tgz",
      "integrity": "sha512-hdF5ZgjTqgAntKkklYw0R03MG2x/bSzTtkxmIRw/sTNV8YXsCJ1tfLAX23lhxhHJlEf3CRCOCGGWw3vI3GaSPw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "punycode": "^2.3.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/type-detect": {
      "version": "4.0.8",
      "resolved": "https://registry.npmjs.org/type-detect/-/type-detect-4.0.8.tgz",
      "integrity": "sha512-0fr/mIH1dlO+x7TlcMy+bIDqKPsw/70tVyeHW787goQjhmqaZe10uwLujubK9q9Lg6Fiho1KUKDYz0Z7k7g5/g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/type-fest": {
      "version": "0.21.3",
      "resolved": "https://registry.npmjs.org/type-fest/-/type-fest-0.21.3.tgz",
      "integrity": "sha512-t0rzBq87m3fVcduHDUFhKmyyX+9eo6WQjZvf51Ea/M0Q7+T374Jp1aUiyUl0GKxp8M/OETVHSDvmkyPgvX+X2w==",
      "license": "(MIT OR CC0-1.0)",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/typescript": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/typescript/-/typescript-6.0.3.tgz",
      "integrity": "sha512-y2TvuxSZPDyQakkFRPZHKFm+KKVqIisdg9/CZwm9ftvKXLP8NRWj38/ODjNbr43SsoXqNuAisEf1GdCxqWcdBw==",
      "devOptional": true,
      "license": "Apache-2.0",
      "bin": {
        "tsc": "bin/tsc",
        "tsserver": "bin/tsserver"
      },
      "engines": {
        "node": ">=14.17"
      }
    },
    "node_modules/undici-types": {
      "version": "8.9.0",
      "resolved": "https://registry.npmjs.org/undici-types/-/undici-types-8.9.0.tgz",
      "integrity": "sha512-KTDyRTYX8sWmKXAikPHHSyc63CRPETMctyjKFupcC6OBLXT3xsN0e9aF7m+mIXutFWpUXuedtowG7iLOzp0kQg==",
      "license": "MIT"
    },
    "node_modules/unicode-canonical-property-names-ecmascript": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/unicode-canonical-property-names-ecmascript/-/unicode-canonical-property-names-ecmascript-2.0.1.tgz",
      "integrity": "sha512-dA8WbNeb2a6oQzAQ55YlT5vQAWGV9WXOsi3SskE3bcCdM0P4SDd+24zS/OCacdRq5BkdsRj9q3Pg6YyQoxIGqg==",
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/unicode-match-property-ecmascript": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/unicode-match-property-ecmascript/-/unicode-match-property-ecmascript-2.0.0.tgz",
      "integrity": "sha512-5kaZCrbp5mmbz5ulBkDkbY0SsPOjKqVS35VpL9ulMPfSl0J0Xsm+9Evphv9CoIZFwre7aJoa94AY6seMKGVN5Q==",
      "license": "MIT",
      "dependencies": {
        "unicode-canonical-property-names-ecmascript": "^2.0.0",
        "unicode-property-aliases-ecmascript": "^2.0.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/unicode-match-property-value-ecmascript": {
      "version": "2.2.1",
      "resolved": "https://registry.npmjs.org/unicode-match-property-value-ecmascript/-/unicode-match-property-value-ecmascript-2.2.1.tgz",
      "integrity": "sha512-JQ84qTuMg4nVkx8ga4A16a1epI9H6uTXAknqxkGF/aFfRLw1xC/Bp24HNLaZhHSkWd3+84t8iXnp1J0kYcZHhg==",
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/unicode-property-aliases-ecmascript": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/unicode-property-aliases-ecmascript/-/unicode-property-aliases-ecmascript-2.2.0.tgz",
      "integrity": "sha512-hpbDzxUY9BFwX+UeBnxv3Sh1q7HFxj48DTmXchNgRa46lO8uj3/1iEn3MiNUYTg1g9ctIqXCCERn8gYZhHC5lQ==",
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/unpipe": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/unpipe/-/unpipe-1.0.0.tgz",
      "integrity": "sha512-pjy2bYhSsufwWlKwPc+l3cN7+wuJlK6uz0YdJEOlQDbl6jo/YlPi4mb8agUkVC8BF7V8NuzeyPNqRksA3hztKQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/unrs-resolver": {
      "version": "1.13.0",
      "resolved": "https://registry.npmjs.org/unrs-resolver/-/unrs-resolver-1.13.0.tgz",
      "integrity": "sha512-mcPQo9Vm6kXd84d/WqMiYBi2CcA57QHBX/ev5PoUEb8b2oQzUvJ6xYsfseQblnCncgnVmCZGWiFwK7KkS5JZJA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "napi-postinstall": "^0.3.7"
      },
      "funding": {
        "url": "https://opencollective.com/unrs-resolver"
      },
      "optionalDependencies": {
        "@unrs/resolver-binding-android-arm-eabi": "1.13.0",
        "@unrs/resolver-binding-android-arm64": "1.13.0",
        "@unrs/resolver-binding-darwin-arm64": "1.13.0",
        "@unrs/resolver-binding-darwin-x64": "1.13.0",
        "@unrs/resolver-binding-freebsd-x64": "1.13.0",
        "@unrs/resolver-binding-linux-arm-gnueabihf": "1.13.0",
        "@unrs/resolver-binding-linux-arm-musleabihf": "1.13.0",
        "@unrs/resolver-binding-linux-arm64-gnu": "1.13.0",
        "@unrs/resolver-binding-linux-arm64-musl": "1.13.0",
        "@unrs/resolver-binding-linux-loong64-gnu": "1.13.0",
        "@unrs/resolver-binding-linux-loong64-musl": "1.13.0",
        "@unrs/resolver-binding-linux-ppc64-gnu": "1.13.0",
        "@unrs/resolver-binding-linux-riscv64-gnu": "1.13.0",
        "@unrs/resolver-binding-linux-riscv64-musl": "1.13.0",
        "@unrs/resolver-binding-linux-s390x-gnu": "1.13.0",
        "@unrs/resolver-binding-linux-x64-gnu": "1.13.0",
        "@unrs/resolver-binding-linux-x64-musl": "1.13.0",
        "@unrs/resolver-binding-openharmony-arm64": "1.13.0",
        "@unrs/resolver-binding-win32-arm64-msvc": "1.13.0",
        "@unrs/resolver-binding-win32-ia32-msvc": "1.13.0",
        "@unrs/resolver-binding-win32-x64-msvc": "1.13.0"
      }
    },
    "node_modules/update-browserslist-db": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/update-browserslist-db/-/update-browserslist-db-1.4.0.tgz",
      "integrity": "sha512-WPJuOnjI9FWDct4fB+ej4Mz8opLaw5CDcZ2t44tFZ0vIQVYWzBhWR3mkixuUj/A7+vY4V9+ApOZ2YYLwdgq46w==",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "escalade": "^3.2.0",
        "picocolors": "^1.1.1"
      },
      "bin": {
        "update-browserslist-db": "cli.js"
      },
      "peerDependencies": {
        "browserslist": ">= 4.21.0"
      }
    },
    "node_modules/use-latest-callback": {
      "version": "0.2.6",
      "resolved": "https://registry.npmjs.org/use-latest-callback/-/use-latest-callback-0.2.6.tgz",
      "integrity": "sha512-FvRG9i1HSo0wagmX63Vrm8SnlUU3LMM3WyZkQ76RnslpBrX694AdG4A0zQBx2B3ZifFA0yv/BaEHGBnEax5rZg==",
      "license": "MIT",
      "peerDependencies": {
        "react": ">=16.8"
      }
    },
    "node_modules/use-sync-external-store": {
      "version": "1.7.0",
      "resolved": "https://registry.npmjs.org/use-sync-external-store/-/use-sync-external-store-1.7.0.tgz",
      "integrity": "sha512-6L+EeigHMQhdaIPNIFUKwfWJSwWFQ8gJbJ2DLOs5sDIegTwR9fRxvnM3uciHKjIZhFz+KAv2emhWMRvDmMcY8A==",
      "license": "MIT",
      "peerDependencies": {
        "react": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0"
      }
    },
    "node_modules/utils-merge": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/utils-merge/-/utils-merge-1.0.1.tgz",
      "integrity": "sha512-pMZTvIkT1d+TFGvDOqodOclx0QWkkgi6Tdoa8gC8ffGAAqz9pzPTZWAybbsHHoED/ztMtkv/VoYTYyShUn81hA==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4.0"
      }
    },
    "node_modules/v8-to-istanbul": {
      "version": "9.3.0",
      "resolved": "https://registry.npmjs.org/v8-to-istanbul/-/v8-to-istanbul-9.3.0.tgz",
      "integrity": "sha512-kiGUalWN+rgBJ/1OHZsBtU4rXZOfj/7rKQxULKlIzwzQSvMJUUNgPwJEEh7gU6xEVxC0ahoOBvN2YI8GH6FNgA==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "@jridgewell/trace-mapping": "^0.3.12",
        "@types/istanbul-lib-coverage": "^2.0.1",
        "convert-source-map": "^2.0.0"
      },
      "engines": {
        "node": ">=10.12.0"
      }
    },
    "node_modules/validate-npm-package-name": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/validate-npm-package-name/-/validate-npm-package-name-5.0.1.tgz",
      "integrity": "sha512-OljLrQ9SQdOUqTaQxqL5dEfZWrXExyyWsozYlAWFawPVNuD83igl7uJD2RTkNMbniIYgt8l81eCJGIdQF7avLQ==",
      "license": "ISC",
      "engines": {
        "node": "^14.17.0 || ^16.13.0 || >=18.0.0"
      }
    },
    "node_modules/vary": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/vary/-/vary-1.1.2.tgz",
      "integrity": "sha512-BNGbWLfd0eUPabhkXUVm0j8uuvREyTh5ovRa/dyow/BqAbZJyC+5fU+IzQOzmAKzYqYRAISoRhdQr3eIZ/PXqg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/vlq": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/vlq/-/vlq-1.0.1.tgz",
      "integrity": "sha512-gQpnTgkubC6hQgdIcRdYGDSDc+SaujOdyesZQMv6JlfQee/9Mp0Qhnys6WxDWvQnL5WZdT7o2Ul187aSt0Rq+w==",
      "license": "MIT"
    },
    "node_modules/w3c-xmlserializer": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/w3c-xmlserializer/-/w3c-xmlserializer-5.0.0.tgz",
      "integrity": "sha512-o8qghlI8NZHU1lLPrpi2+Uq7abh4GGPpYANlalzWxyWteJOCsr/P+oPBA49TOLu5FTZO4d3F9MnWJfiMo4BkmA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "xml-name-validator": "^5.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/walker": {
      "version": "1.0.8",
      "resolved": "https://registry.npmjs.org/walker/-/walker-1.0.8.tgz",
      "integrity": "sha512-ts/8E8l5b7kY0vlWLewOkDXMmPdLcVV4GmOQLyxuSswIJsweeFZtAsMF7k1Nszz+TYBQrlYRmzOnr398y1JemQ==",
      "dev": true,
      "license": "Apache-2.0",
      "peer": true,
      "dependencies": {
        "makeerror": "1.0.12"
      }
    },
    "node_modules/warn-once": {
      "version": "0.1.1",
      "resolved": "https://registry.npmjs.org/warn-once/-/warn-once-0.1.1.tgz",
      "integrity": "sha512-VkQZJbO8zVImzYFteBXvBOZEl1qL175WH8VmZcxF2fZAoudNhNDvHi+doCaAEdU2l2vtcIwa2zn0QK5+I1HQ3Q==",
      "license": "MIT"
    },
    "node_modules/wcwidth": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/wcwidth/-/wcwidth-1.0.1.tgz",
      "integrity": "sha512-XHPEwS0q6TaxcvG85+8EYkbiCux2XtWG2mkc47Ng2A77BQu9+DqIOJldST4HgPkuea7dvKSj5VgX3P1d4rW8Tg==",
      "license": "MIT",
      "dependencies": {
        "defaults": "^1.0.3"
      }
    },
    "node_modules/webidl-conversions": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/webidl-conversions/-/webidl-conversions-7.0.0.tgz",
      "integrity": "sha512-VwddBukDzu71offAQR975unBIGqfKZpM+8ZX6ySk8nYhVoo5CYaZyzt3YBvYtRtO+aoGlqxPg/B87NGVZ/fu6g==",
      "dev": true,
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/whatwg-encoding": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/whatwg-encoding/-/whatwg-encoding-3.1.1.tgz",
      "integrity": "sha512-6qN4hJdMwfYBtE3YBTTHhoeuUrDBPZmbQaxWAqSALV/MeEnR5z1xd8UKud2RAkFoPkmB+hli1TZSnyi84xz1vQ==",
      "deprecated": "Use @exodus/bytes instead for a more spec-conformant and faster implementation",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "iconv-lite": "0.6.3"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/whatwg-fetch": {
      "version": "3.6.20",
      "resolved": "https://registry.npmjs.org/whatwg-fetch/-/whatwg-fetch-3.6.20.tgz",
      "integrity": "sha512-EqhiFU6daOA8kpjOWTL0olhVOF3i7OrFzSYiGsEMB8GcXS+RrzauAERX65xMeNWVqxA6HXH2m69Z9LaKKdisfg==",
      "license": "MIT"
    },
    "node_modules/whatwg-mimetype": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/whatwg-mimetype/-/whatwg-mimetype-4.0.0.tgz",
      "integrity": "sha512-QaKxh0eNIi2mE9p2vEdzfagOKHCcj1pJ56EEHGQOVxp8r9/iszLUUV7v89x9O1p/T+NlTM5W7jW6+cz4Fq1YVg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/whatwg-url": {
      "version": "14.2.0",
      "resolved": "https://registry.npmjs.org/whatwg-url/-/whatwg-url-14.2.0.tgz",
      "integrity": "sha512-De72GdQZzNTUBBChsXueQUnPKDkg/5A5zp7pFDuQAj5UFoENpiACU0wlCvzpAGnTkj++ihpKwKyYewn/XNUbKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "tr46": "^5.1.0",
        "webidl-conversions": "^7.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/whatwg-url-minimum": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/whatwg-url-minimum/-/whatwg-url-minimum-0.2.0.tgz",
      "integrity": "sha512-BtjXU1caNcCFfETP2DhqSeVPfRDl2MTUitI107RE34rJXjR/izfUtR5IoTFOK1WqjNLXbbeqaCH/mQAOLjpc8g==",
      "license": "MIT"
    },
    "node_modules/which": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/which/-/which-2.0.2.tgz",
      "integrity": "sha512-BLI3Tl1TW3Pvl70l3yq3Y64i+awpwXqsGBYWkkqMtnbXgrMD+yj7rhW0kuEDxzJaYXGjEW5ogapKNMEKNMjibA==",
      "license": "ISC",
      "dependencies": {
        "isexe": "^2.0.0"
      },
      "bin": {
        "node-which": "bin/node-which"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/wrap-ansi": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/wrap-ansi/-/wrap-ansi-7.0.0.tgz",
      "integrity": "sha512-YVGIj2kamLSTxw6NsZjoBxfSwsn0ycdesmc4p+Q21c5zPuZ1pl+NfxVdxPtdHvmNVOQ6XSYG4AUtyt/Fi7D16Q==",
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.0.0",
        "string-width": "^4.1.0",
        "strip-ansi": "^6.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/wrap-ansi?sponsor=1"
      }
    },
    "node_modules/wrap-ansi-cjs": {
      "name": "wrap-ansi",
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/wrap-ansi/-/wrap-ansi-7.0.0.tgz",
      "integrity": "sha512-YVGIj2kamLSTxw6NsZjoBxfSwsn0ycdesmc4p+Q21c5zPuZ1pl+NfxVdxPtdHvmNVOQ6XSYG4AUtyt/Fi7D16Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.0.0",
        "string-width": "^4.1.0",
        "strip-ansi": "^6.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/wrap-ansi?sponsor=1"
      }
    },
    "node_modules/wrappy": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/wrappy/-/wrappy-1.0.2.tgz",
      "integrity": "sha512-l4Sp/DRseor9wL6EvV2+TuQn63dMkPjZ/sp9XkghTEbV9KlPS1xUsZ3u7/IQO4wxtcFB4bgpQPRcR3QCvezPcQ==",
      "dev": true,
      "license": "ISC",
      "peer": true
    },
    "node_modules/write-file-atomic": {
      "version": "4.0.2",
      "resolved": "https://registry.npmjs.org/write-file-atomic/-/write-file-atomic-4.0.2.tgz",
      "integrity": "sha512-7KxauUdBmSdWnmpaGFg+ppNjKF8uNLry8LyzjauQDOVONfFLNKrKvQOxZ/VuTIcS/gge/YNahf5RIIQWTSarlg==",
      "dev": true,
      "license": "ISC",
      "peer": true,
      "dependencies": {
        "imurmurhash": "^0.1.4",
        "signal-exit": "^3.0.7"
      },
      "engines": {
        "node": "^12.13.0 || ^14.15.0 || >=16.0.0"
      }
    },
    "node_modules/ws": {
      "version": "8.23.3",
      "resolved": "https://registry.npmjs.org/ws/-/ws-8.23.3.tgz",
      "integrity": "sha512-ezVYJPCegmCKBHT601xMRCmEkPIfkpOPwDjbAtrqG2JTYl5BlJgC5EUDoHRCq81oSMoqA0Tr0S4pns1xtL+PSg==",
      "license": "MIT",
      "engines": {
        "node": ">=10.0.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": ">=5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/xcode": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/xcode/-/xcode-4.0.0.tgz",
      "integrity": "sha512-dDaoWzc9EP2fp9FS9PVZUkyvFxY4y1TOV9pcKaKLk++Ei/qb97XDFEVP7GnW7Osii/TzVABJ0jq2F+9/lq0TVA==",
      "license": "Apache-2.0",
      "dependencies": {
        "simple-plist": "^1.3.1"
      },
      "engines": {
        "node": ">=14.17.0"
      }
    },
    "node_modules/xml-name-validator": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/xml-name-validator/-/xml-name-validator-5.0.0.tgz",
      "integrity": "sha512-EvGK8EJ3DhaHfbRlETOWAS5pO9MZITeauHKJyb8wyajUfQUenkIg2MvLDTZ4T/TgIcm3HU0TFBgWWboAZ30UHg==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/xml2js": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/xml2js/-/xml2js-0.6.0.tgz",
      "integrity": "sha512-eLTh0kA8uHceqesPqSE+VvO1CDDJWMwlQfB6LuN6T8w6MaDJ8Txm8P7s5cHD0miF0V+GGTZrDQfxPZQVsur33w==",
      "license": "MIT",
      "dependencies": {
        "sax": ">=0.6.0",
        "xmlbuilder": "~11.0.0"
      },
      "engines": {
        "node": ">=4.0.0"
      }
    },
    "node_modules/xml2js/node_modules/xmlbuilder": {
      "version": "11.0.1",
      "resolved": "https://registry.npmjs.org/xmlbuilder/-/xmlbuilder-11.0.1.tgz",
      "integrity": "sha512-fDlsI/kFEx7gLvbecc0/ohLG50fugQp8ryHzMTuW9vSa1GJ0XYWKnhsUx7oie3G98+r56aTQIUB4kht42R3JvA==",
      "license": "MIT",
      "engines": {
        "node": ">=4.0"
      }
    },
    "node_modules/xmlbuilder": {
      "version": "15.1.1",
      "resolved": "https://registry.npmjs.org/xmlbuilder/-/xmlbuilder-15.1.1.tgz",
      "integrity": "sha512-yMqGBqtXyeN1e3TGYvgNgDVZ3j84W4cwkOXQswghol6APgZWaff9lnbvN7MHYJOiXsvGPXtjTYJEiC9J2wv9Eg==",
      "license": "MIT",
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/xmlchars": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/xmlchars/-/xmlchars-2.2.0.tgz",
      "integrity": "sha512-JZnDKK8B0RCDw84FNdDAIpZK+JuJw+s7Lz8nksI7SIuU3UXJJslUthsi+uWBUYOwPFwW7W7PRLRfUKpxjtjFCw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/y18n": {
      "version": "5.0.8",
      "resolved": "https://registry.npmjs.org/y18n/-/y18n-5.0.8.tgz",
      "integrity": "sha512-0pfFzegeDWJHJIAmTLRP2DwHjdF5s7jo9tuztdQxAhINCdvS+3nGINqPd00AphqJR/0LhANUS6/+7SCb98YOfA==",
      "license": "ISC",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/yallist": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/yallist/-/yallist-3.1.1.tgz",
      "integrity": "sha512-a4UGQaWPH59mOXUYnAG2ewncQS4i4F43Tv3JoAM+s2VDAmS9NsK8GpDMLrCHPksFT7h3K6TOoUNn2pb7RoXx4g==",
      "license": "ISC"
    },
    "node_modules/yargs": {
      "version": "17.7.3",
      "resolved": "https://registry.npmjs.org/yargs/-/yargs-17.7.3.tgz",
      "integrity": "sha512-GZtjxm/J/4TSxuL3FNYjCmLktBTnIw/rVmKSIyKeYAZpmJB2ig9VauCC5xsa82GNKVKDAqpOn3KVzNt0zmrU0g==",
      "license": "MIT",
      "dependencies": {
        "cliui": "^8.0.1",
        "escalade": "^3.1.1",
        "get-caller-file": "^2.0.5",
        "require-directory": "^2.1.1",
        "string-width": "^4.2.3",
        "y18n": "^5.0.5",
        "yargs-parser": "^21.1.1"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/yargs-parser": {
      "version": "21.1.1",
      "resolved": "https://registry.npmjs.org/yargs-parser/-/yargs-parser-21.1.1.tgz",
      "integrity": "sha512-tVpsJW7DdjecAiFpbIB1e3qxIQsE6NoPc5/eTdrbbIC4h0LVsWhnoa3g+m2HclBIujHzsxZ4VJVA+GUuc2/LBw==",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/yocto-queue": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/yocto-queue/-/yocto-queue-0.1.0.tgz",
      "integrity": "sha512-rVksvsnNCdJ/ohGc6xgPwyN8eheCxsiLM8mxuE/t/mOVqJewPuO1miLpTHQiRgTKCLexL4MeAFVagts7HmNZ2Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/zod": {
      "version": "4.6.7",
      "resolved": "https://registry.npmjs.org/zod/-/zod-4.6.7.tgz",
      "integrity": "sha512-g8W2D2kU6a8untc053fX1uVBKzM7yqAxW/3zwk83+6RyF2+SKOuV+c0wBDhUwzV1PaGapmZH+rmcUzPf+3CGwg==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/colinhacks"
      }
    },
    "node_modules/zustand": {
      "version": "5.1.0",
      "resolved": "https://registry.npmjs.org/zustand/-/zustand-5.1.0.tgz",
      "integrity": "sha512-ciJZlP48M1PTQbVQq81CGVFxHTLpZNrFjKqwjtCU34AWuXTZT/jrF3p9+fI84Cf1eSCMLapxqBy/SNTfwOBuqA==",
      "license": "MIT",
      "engines": {
        "node": ">=12.20.0"
      },
      "peerDependencies": {
        "@types/react": ">=18.0.0",
        "immer": ">=9.0.6",
        "react": ">=18.0.0",
        "use-sync-external-store": ">=1.2.0"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        },
        "immer": {
          "optional": true
        },
        "react": {
          "optional": true
        },
        "use-sync-external-store": {
          "optional": true
        }
      }
    }
  }
}
````

## tsconfig.json

````json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "noEmit": true,
    "types": ["jest", "react", "react-native"],
    "skipLibCheck": true
  },
  "include": ["**/*.ts", "**/*.tsx"]
}
````

## app.config.js

````javascript
const release = process.env.FITTRACK_OFFLINE === '1'
module.exports = {
  expo: {
    name: 'FitTrack',
    icon: './assets/icon.png',
    slug: 'fittrack-local',
    scheme: 'fittrack',
    version: '1.0.0',
    orientation: 'portrait',
    userInterfaceStyle: 'automatic',
    updates: { enabled: false },
    ios: { bundleIdentifier: 'com.fittrack.personal', supportsTablet: true },
    android: {
      package: 'com.fittrack.personal',
      allowBackup: false,
      blockedPermissions: [
        'android.permission.RECORD_AUDIO',
        'android.permission.READ_MEDIA_VIDEO',
        'android.permission.READ_MEDIA_AUDIO',
        'android.permission.WRITE_EXTERNAL_STORAGE',
        'android.permission.READ_EXTERNAL_STORAGE',
        'android.permission.SYSTEM_ALERT_WINDOW',
        ...(release
          ? ['android.permission.INTERNET', 'android.permission.ACCESS_NETWORK_STATE']
          : []),
      ],
    },
    plugins: [
      'expo-sqlite',
      [
        'expo-image-picker',
        {
          photosPermission: 'Select a progress photo to keep in FitTrack.',
          cameraPermission: 'Take a progress photo for your private log.',
          microphonePermission: false,
        },
      ],
      [
        'expo-local-authentication',
        { faceIDPermission: 'Use Face ID to unlock your fitness log.' },
      ],
      'expo-notifications',
    ],
  },
}
````

## eas.json

````json
{
  "build": {
    "development": { "developmentClient": true, "distribution": "internal" },
    "preview": {
      "distribution": "internal",
      "env": { "FITTRACK_OFFLINE": "1" },
      "android": { "buildType": "apk" }
    },
    "production": { "env": { "FITTRACK_OFFLINE": "1" }, "android": { "buildType": "app-bundle" } }
  }
}
````

## jest.config.js

````javascript
module.exports = {
  preset: 'jest-expo',
  testMatch: ['**/tests/**/*.test.ts?(x)'],
  clearMocks: true,
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
}
````

## index.ts

````typescript
import 'react-native-gesture-handler'
import { registerRootComponent } from 'expo'
import App from './App'
registerRootComponent(App)
````

## App.tsx

````tsx
import { useEffect, useState, useRef } from 'react'
import { AppState, View, StatusBar, useColorScheme, ActivityIndicator, Modal } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { House, Dumbbell, Scale, ChartNoAxesCombined, Trophy, LockKeyhole } from './src/icons'
import * as Auth from 'expo-local-authentication'
import Animated, { ZoomIn } from 'react-native-reanimated'
import { Palette, light, dark, Btn, T, RowBox, Flex, Card, useC } from './src/components/ui'
import { init, dismissToast, store, profile, pref, run, write } from './src/db'
import { syncReminders } from './src/services/alerts'
import { date } from './src/services/math'
import { Home, Progress } from './src/screens/Overview'
import { Train, Session, Summary } from './src/screens/Training'
import { Body, Goals, Photos } from './src/screens/Body'
import { Programs, Template } from './src/screens/Planner'
import { Exercise, Library } from './src/screens/Library'
import { Recovery, Nutrition } from './src/screens/Daily'
import { Onboarding, Settings, Reminders } from './src/screens/Settings'
const Stack = createNativeStackNavigator(),
  Tab = createBottomTabNavigator()
function Tabs() {
  const c = useC(),
    safe = useSafeAreaInsets()
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: c.card,
          borderTopColor: c.line,
          height: 64 + safe.bottom,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.muted,
        tabBarHideOnKeyboard: true,
        tabBarIcon: ({ color, size }) => {
          const Icon = (
            { Home: House, Train: Dumbbell, Body: Scale, Progress: ChartNoAxesCombined } as Record<
              string,
              typeof House
            >
          )[route.name]
          return <Icon color={color} size={size} />
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Train" component={Train} />
      <Tab.Screen name="Body" component={Body} />
      <Tab.Screen name="Progress" component={Progress} />
    </Tab.Navigator>
  )
}
function Notices() {
  const c = useC(),
    text = store((s) => s.toast),
    undo = store((s) => s.undo),
    award = store((s) => s.award),
    safe = useSafeAreaInsets()
  const clear = dismissToast,
    dismiss = () =>
      write(() =>
        run(
          "UPDATE goals SET seen=1 WHERE id=(SELECT id FROM goals WHERE status='achieved' AND seen=0 LIMIT 1)",
        ),
      )
  return (
    <>
      {!!text && (
        <View
          style={{
            position: 'absolute',
            top: safe.top + 6,
            left: 14,
            right: 14,
            backgroundColor: c.ink,
            borderRadius: 20,
            paddingHorizontal: 14,
            elevation: 15,
          }}
        >
          <RowBox>
            <Flex>
              <T color={c.bg} size={14}>
                {text}
              </T>
            </Flex>
            <Btn
              text={undo ? 'Undo' : 'Got it'}
              on={() => {
                clear()
                undo?.()
              }}
            />
          </RowBox>
        </View>
      )}
      <Modal visible={!!award} transparent onRequestClose={dismiss}>
        <View
          style={{ flex: 1, backgroundColor: '#081D18CC', justifyContent: 'center', padding: 28 }}
        >
          <Animated.View entering={ZoomIn.springify()}>
            <Card>
              <Trophy color={c.other} size={56} />
              <T b size={30}>
                Goal achieved!
              </T>
              <T>{award}</T>
              <Btn main text="Keep going" on={dismiss} />
            </Card>
          </Animated.View>
        </View>
      </Modal>
    </>
  )
}
function Root() {
  const scheme = useColorScheme(),
    [ready, set] = useState(false),
    [error, err] = useState(''),
    [locked, lock] = useState(false),
    busy = useRef(false),
    last = useRef(date())
  store((s) => s.rev)
  function boot() {
    err('')
    try {
      init()
      lock(pref('lock') === '1')
      set(true)
      void syncReminders()
    } catch (e) {
      err(String(e))
    }
  }
  useEffect(() => {
    const timer = setTimeout(boot, 30)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (!ready) return
    function check() {
      if (last.current !== date()) {
        last.current = date()
        write(() => {}, true)
      }
    }
    const interval = setInterval(check, 60000)
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background' && !busy.current && pref('lock') === '1') lock(true)
      if (state === 'active') check()
    })
    return () => {
      sub.remove()
      clearInterval(interval)
    }
  }, [ready])
  const p = ready ? profile() : {},
    c = p.theme === 'dark' || (p.theme !== 'light' && scheme === 'dark') ? dark : light,
    base = c.dark ? DarkTheme : DefaultTheme
  return (
    <Palette.Provider value={c}>
      <StatusBar barStyle={c.dark ? 'light-content' : 'dark-content'} />
      {!ready ? (
        <View
          style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: c.bg, gap: 16 }}
        >
          <T b size={32}>
            FitTrack
          </T>
          {error ? (
            <>
              <T>{error}</T>
              <Btn text="Retry" on={boot} />
            </>
          ) : (
            <>
              <ActivityIndicator color={c.accent} />
              {[145, 92, 92].map((h, i) => (
                <View key={i} style={{ height: h, borderRadius: 20, backgroundColor: c.soft }} />
              ))}
            </>
          )}
        </View>
      ) : (
        <>
          <NavigationContainer
            theme={{
              ...base,
              colors: {
                ...base.colors,
                background: c.bg,
                card: c.card,
                text: c.ink,
                primary: c.accent,
                border: c.line,
              },
            }}
          >
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
              {!p.id ? (
                <Stack.Screen name="Welcome" component={Onboarding} />
              ) : (
                <>
                  <Stack.Screen name="Main" component={Tabs} />
                  {Object.entries({
                    Settings,
                    Reminders,
                    Session,
                    Summary,
                    Programs,
                    Template,
                    Exercise,
                    Library,
                    Photos,
                    Goals,
                    Nutrition,
                    Recovery,
                  }).map(([name, component]) => (
                    <Stack.Screen key={name} name={name} component={component} />
                  ))}
                </>
              )}
            </Stack.Navigator>
          </NavigationContainer>
          {!locked && <Notices />}
          <Modal visible={locked} animationType="none" onRequestClose={() => {}}>
            <View
              style={{
                flex: 1,
                backgroundColor: c.bg,
                padding: 30,
                justifyContent: 'center',
                gap: 20,
              }}
            >
              <LockKeyhole color={c.accent} size={48} />
              <T b size={32}>
                FitTrack is locked
              </T>
              <Btn
                main
                text="Unlock"
                on={async () => {
                  if (busy.current) return
                  busy.current = true
                  try {
                    const result = await Auth.authenticateAsync({
                      promptMessage: 'Unlock FitTrack',
                    })
                    if (result.success) lock(false)
                  } finally {
                    busy.current = false
                  }
                }}
              />
            </View>
          </Modal>
        </>
      )}
    </Palette.Provider>
  )
}
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Root />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
````

## assets/icon.png

````base64
iVBORw0KGgoAAAANSUhEUgAABAAAAAQACAIAAADwf7zUAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAHdElNRQfqDBINCw5If4fOAAAx+0lEQVR42u3d95vddZ338XNm0ia9kd4bKXQkIAQCKEhHRMWurLqwi2W9dbGgq66rri6WlVtERRRU1AVsdAnFYABDAoQSSEhI76STnpm5f7jnumbDFUgCM/M+830/Hn/B68qVk5zn+XxLueeJR5UAAIAcqqIHAAAALUcAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIpE30AICXa9euTc+eHfv37z54UM/Bg3sOHNSjb5+uPXp0rKlpV1VVjl4H0KC+vn779l0bNmxdtWrT0qXrFy1au2jx2uXLN6xbt6W2ti56Hbyics8Tj4reAFDq0qXD6NF9jzt2xGmnTejYsV30HIDXZd681Xfd/dSMGQtXrNgYvQVeTgAAkfr27XrCCaPeddGx3brVRG8BaBY/u+7Be++dvXbtlugh0EAAAAE6d24/6YTRl1wyuWPH9tFbAFrCzMcWXXvt1BdeWBM9BAQA0LKGDO757ncfe+qp46KHAAR46uml3//+PUuXro8eQmoCAGghY8b0/fjH3jRmTL/oIQDBbrrp0V/+6uEdO3ZHDyEpAQA0u+HDe3/6/7xl9Oi+0UMAKshlH/vVvHmro1eQUXXN0P7RG4DC6tmj06f+z+kfu+xNvXp1jt4CUFnOPuuwdWtfel4D0OIEANAsqqrK555zxLe+9Y5hQ3tHbwGoUMcdN7JLlw4zZy6MHkIuAgBoeoMH9/zxNR886aQx0UMAKt3Ysf0HD+k5bdq8+vroKaQhAICmVC6Xzj//yK/9+wU1NW2jtwC0DsOG9h44oMffpj0fPYQsBADQZLp27fCf33z7WWcdFj0EoJUZPrx3+3ZtHn98cfQQUhAAQNMYM7rvz3/+4YMO6hI9BKBVmjBh4NKl6xYuXBs9hOKrih4AFMEpp4y96qr3Rq8AaN0+/7mzBw7sEb2C4hMAwOv1vvce97nPnhW9AqAIvnPlRVVV5egVFJxLgIDXrlwuf+pfTrvwwjdEDwEoiJqaths3bJszd2X0EIrMCQDwGlVXV/3bl84944xDo4cAFMpll53atWtN9AqKzAkA8FpUV5e/8uXzjztuZPQQgAJq26Z6hreD0WycAAAHrFwuf+Hz50ycOCJ6CEAxXXDBUd26OQSguQgA4IB9/GOnTpo0OnoFQJGddaYLLGkuAgA4MBdddMzZZx8evQKg4D70oUnV1b6n0Sz8xQIOwKRJo//h4hOjVwCkcPDB/aInUEwCANhfw4b1/tIXz41eAZDFWWcdFj2BYhIAwH7p2LHdj6/5QPQKgEROe/N4LwWjOQgAYL989vIzoycApNO3b9foCRSQAAD27U2njvPIf4CWN3as9zXR9AQAsA+9e3e+3M//ABGOPnpo9AQKSAAA+/DFK86JngCQ1HHHOn2l6QkA4NUcf/yoceMGRK8ASKpLlw7uA6bJCQDgFXXo0PbL/3Ze9AqA1Nq3bxs9gaIRAMAruvDCo6MnAGRXUyMAaGICANi77t07fuD9x0evAMiuQwcBQBMTAMDevfvdx0ZPAKDUtm119ASKRgAAe9G9e8e3nn9k9AoASuWym4BpYgIA2IvzzzsiegIApVKpVFdXFz2BohEAwMu1b9/mPe85LnoFAKVSqbRzZ230BIpGAAAvd9yxI6InANBgx/Zd0RMoGgEAvNwll54cPQGABtsEAE1NAAB76Nu3a6+enaNXANBg587d0RMoGgEA7OGkk8ZETwCgwaZN2+rq6qNXUDQCANjDBz9wQvQEABrMmLkwegIFJACARj17dvLGGYDKMWvWkugJFJAAABodMmFg9AQAGs2ZszJ6AgUkAIBGkycfHD0BgEbLl2+InkABCQCgQblcmjRpdPQKABqsXrN5xw6PAKLpCQCgQc+enaInANDo7rueip5AMQkAoMGYMf2iJwDQaObMRdETKCYBADQ44fhR0RMAaLRo8droCRSTAAAanHbahOgJADTYunXH1q07o1dQTAIAKJVKpW7daqInANDo9jvcAEBzEQBAqVQqjRrZJ3oCAI2mT38hegKFJQCAUqlUOu64EdETAGi0YMGL0RMoLAEAlEql0jnnHBE9AYBGmzdvj55AYQkAoNS5c/uqqnL0CgAa3HbbrOgJFJkAAErDh/WOngBAo4cfmR89gSITAEDpmGOGR08AoNG8eaujJ1BkAgAonXXWYdETAGi0YcPW6AkUmQCA7Gpq2nbp0iF6BQAN7r332egJFJwAgOyGDOkVPQGARtOmPR89gYITAJDd0UcNjZ4AQKM5c1dGT6DgBABk95a3HBI9AYBGa9duiZ5AwQkASK19+zb9+nWLXgFAg4cenldfXx+9goITAJDawIE9oicA0Gjq1LnREyg+AQCpHXH44OgJADR69tnl0RMoPgEAqb35zeOjJwDQaPXqzdETKD4BAHm1bVs9cmSf6BUANHhi1uK6OjcA0OwEAOTl9l+AinL//c9FTyAFAQB5HXrowOgJADR6+ull0RNIQQBAXqeeMi56AgCNVq7cGD2BFAQAJFVdXXXooYOiVwDQ4PnnV+3eXRe9ghQEACTVp0+X6AkANJpy7+zoCWQhACCp8eMHRE8AoNGsWUuiJ5CFAICkJp90cPQEABotW7YhegJZCADIqFwuH3vsiOgVADRYtmz9zp27o1eQhQCAjHr27Bg9AYBGd971VPQEEhEAkNHQob2jJwDQ6NHpC6InkIgAgIzGje0fPQGARkuWro+eQCICADLyBgCAynHXXU/V1noDAC1HAEBGhx0mAAAqxe13PBk9gVwEAKRTVVWurvbZB6gU8+atjp5ALr4EQDpt21ZHTwCgwc9+9mBdXX30CnIRAJCOAACoHH+555noCaQjACCdNm0EAEBF+Otf52zYsDV6BekIAEinqqocPQGAUqlUuuGXD0VPICMBAOnU17vYFCDejBkLl3r8PxEEAKSze7enTQPE+9E190dPICkBAOns2lUbPQEguylTZvv5nygCANLZuXN39ASA7K69dmr0BPISAJCOB04DxLr66vvWe/gPcQQAZPTEE4ujJwAktWXLjltvmxW9gtQEAGT0+OMCACDGpz/zOyexxBIAkNEzzyyLngCQ0XU//9uCBS9GryA7AQAZLVy0NnoCQDpLlq676aZHo1eAAICUNm/evmPHrugVALl89rM3ufiHSlBdM7R/9AYgRPmII4ZEbwDI4vLLb1qw0MU/VAQnAJDUX6fOiZ4AkMUPr75v1pNLoldAAwEASS1fvmHr1p3RKwCK79bbZv35z09Er4BGAgDy+sFVU6InABTcjBkLr776vugVsAcBAHlNmzYvegJAkc2bt/orX/2TG3+pNG4Chrxqa+te2rz9mGOGRw8BKKDFi9d+8l9+s3NnbfQQeDknAJDaHXc+FT0BoIDmz1/9sY//eseO3dFDYC+cAEBqtbV18+evPvnksdFDAIrjsccWffZzN/vtn4rlBACye/jh+U96OB1AE7njjiev+OLvd+3y7Z/KJQCA0te/cXv0BIAiuOaaB/77B1Pc9UuFcwkQUNq+fddTTy097bQJ0UMAWrHPff7m+x94LnoF7JsAAEqlUmnVqk2bNm2b6IlAAAduzZrNl1x6w/z5a6KHwH4RAECDOXNWtmtbfcghA6OHALQmN974yL9/7daXXtoRPQT2lwAAGj3+xOKamrbjxw+IHgLQOnzikzfee9+z9fUu+qc1EQDAHh57bNGunbuPPHJo9BCAinbDLx+64ou/X716c/QQOGACAHi5Z55ZvmDBmsmTD44eAlCJnnxyyeWfvfnhh+d72g+tVLnniUdFbwAq0cAB3b///Xd37VoTPQSgUrz44uavf/222c+uiB4Cr4sAAF5RdXXV29521Ec+fFL0EIBgq1Zv+s6Vd816cmn0EGgCAgDYh4MO6nLpJSdPmjQ6eghAgOmPLrj++mnz5q2OHgJNRgAA+2XgwB4feP8bTz55bPQQgBZyzTUP3P/Acxs2bI0eAk1MAAAHoFvXmpMmj/nHj05u165N9BaAprd7d+2vb3xk6tS5S5euj94CzUUAAK/FQQd1OerIIaefPuGQQwZFbwF4Xerq6v/yl6cfenj+nDkr/d5PBgIAeF2qqsrdu3ccMKD7kCG9hg7tNXhQj379uvXo0bFDh3ZVVeXodQAN6uvrt23btWHD1tWrNy1btmHJknVLlqxbvmLDurUvbd+xO3odtCgBAAAAiVRFDwAAAFqOAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJBIm+gBQKWoqWnbu1fnAQO6Dx7cc/DgngMH9jjooC7dunfs0L5NuVyOXgcVpK6ubuvWXevXb1mxcuOSJesWLVq7ePHaFSs2bty4rb6+PnodwD6Ue554VPQGIEyvXp3Hj+t//AmjTj1lXPQWKIIZMxZOmTJ71qwl69Zvid4CsHcCANIpl8vDhvU65ZSxF71zYvQWKKx167Zcd92DDz08b8uWndFbAPYgACCRgw7qctqbx3/wgydED4FEbrtt1m9/N33Nms3RQwAaCAAovnK5NH78wI9+5KRx4/pHb4Gk7rjjyV9cP23jxm3RQwAEABRauVyeOHH4FV84u337ttFbgNL3vv+Xu+9+2n3CQCwBAIV19FFDv/a1C6qrPe0XKsgLL6z54pd+v3atW4SBMAIACmjYsF5XfOGcIUN6RQ8B9u5fL/+fJ59cGr0CSKq6ZqhrgqE4amra/uNHJ3/mM2d069Yxegvwik4/bcLq1Zvmz18TPQTISABAcRx55JBrf3rx2LE+1NAKHP/GUdu27nz22RXRQ4B0BAAUQfv2bT72sVP/6dJToocAB+Doo4dt3rxtzpyV0UOAXAQAtHpDhvT8zY2XjB7dN3oIcMCOOWb4ooUvLl68LnoIkIjHg0DrdtJJY376kw9FrwBeuy9+8dwRw3tHrwAS8RQgaK3K5dLFH5p00UUTo4cATeD8t161ffuu6BVACi4BglapXbvqr3z5/Le85ZDoIUDT6NG94yOPvBC9AkjBJUDQ+nTq1O5HV39g4sQR0UOAJnPGGYeOG+cnOaAlCABoZbp27fDLGz46aFCP6CFAE/vmNy4sl8vRK4DiEwDQmnTt2uE3N17SqVP76CFA06upaXf88SOjVwDFJwCg1ejUqd31v/hImzbV0UOA5vJvXzrPIQDQ3AQAtA7t2lVf9YP3duzYLnoI0LwOPXRg9ASg4AQAtALlculLXzpv4EDX/UPxXfyhSdETgIITANAKXHzxpInHDI9eAbSE8eMHdOtaE70CKDIBAJVu8kljLnqnt31BIkcfPTR6AlBkAgAq2pAhPb/whXOiVwAt6rzzjoieABSZAIDK1a5dm5/+5EPRK4CWNm7cgLZtPe8LaC4CACrXpZecHD0BiNG3b9foCUBhCQCoUIcfPvjssw+LXgHEGDWqT/QEoLAEAFSiDh3afvtb74heAYSZMH5A9ASgsAQAVKL3v++N0ROASBMO8TowoLkIAKg4gwb1ePvb3xC9Aog0coRLgIDmIgCg4nzmM2dETwDiVVWVoycAxSQAoLJMGD9g3Nj+0SuAeNXV/o8GmoV/XKCyfO5zZ0VPACqCEwCgmQgAqCATJgzo08fDv4FSqVQqlwUA0CwEAFSQj132pugJQKWor6+PngAUkwCASjFoUI8RIw6KXgFUitrauugJQDEJAKgUF77t6OgJQAWprXUCADQLAQAVoUP7NmeddVj0CqCCuAQIaCYCACrCEUcOiZ4AVJC5c1dGTwAKSwBARXjnO46JngBUkGefXRE9ASgsAQDxamraTZgwMHoFUEGem+MEAGguAgDijT24X/QEoLIseGFN9ASgsAQAxJs8+eDoCUBlWblqY/QEoLAEAMQ788xDoycAFWTr1p3btu2KXgEUlgCAYN261URPACrLHXc8GT0BKDIBAMFGjuwTPQGoLNOnL4ieABSZAIBgxx07InoCUFleWOAOYKAZCQAIds45h0dPACrL5s3boycARSYAIFLnzu2rq30MgUa33z4regJQcL55QKRhw3pHTwAqy8MPz4+eABScAIBIxxwzPHoCUFmen7c6egJQcAIAIp3lDQDAnjZs2Bo9ASg4AQBhamradu3qJQBAo/vuezZ6AlB8AgDCDBncK3oCUFn+Nu356AlA8QkACHPU0UOjJwCVZc6cldETgOITABDmLadPiJ4AVJa1a7dETwCKTwBAjHbt2vTv3z16BVBBHn5kfn19ffQKoPgEAMQYNLB79ASgskydOid6ApCCAIAYhx8xJHoCUFlmz14RPQFIQQBAjDe/aXz0BKCyrFmzKXoCkIIAgABt2lSPGtUnegVQQWbNWlJb6wYAoCUIAAjQv3+36AlAZbn/geeiJwBZCAAIcOghA6MnAJXlqaeWRk8AshAAEOCUU8ZGTwAqy8qVG6MnAFkIAGhp1dXlww4bHL0CqCDPz1u1e3dd9AogCwEALe2gg7pGTwAqy71TZkdPABIRANDSxo8fED0BqCxPzFoSPQFIRABAS5t80pjoCUBlWbZsQ/QEIBEBAC2qXC4fd9zI6BVABVm+fMPOnbujVwCJCABoUb16dYqeAFSWu//ydPQEIBcBAC1q7MH9oycAleWxxxZFTwByEQDQok6YNCp6AlBZlixZFz0ByEUAQIs69ZRx0ROACrJx47Zt23ZFrwByEQDQcrp37xg9Aagsd975ZPQEIB0BAC1nxIiDoicAleXv0xdETwDSEQDQcg4/bHD0BKCyvPDCmugJQDoCAFrOxInDoycAFWTO3JXbt7sBAGhpAgBaSLnsEiBgD7fcMjN6ApCRAIAW0q5dm+gJQGWZOXNh9AQgIwEALaRTp/bRE4AK8thji156aUf0CiAjAQAtpHNnAQA0+vWNj0RPAJISANBCOnYUAECj2bOXR08AkhIA0ELat3cPANDge9/7S11dffQKICkBAC2kutrHDWhw/wPPRU8A8vKNBFqIX/uA/++aHz+wY8fu6BVAXgIAWsjOnf6/B0qlUunOO5+MngCkJgCghWzd6nl/QOk737l7+3Y/BwCRBAC0EA/8Bnbtqp1y7+zoFUB2AgBaiAAALr/8f9wOBIQTANBCduzYFT0BiDRlyuzZz66IXgEgAKCl1NeXnn9+VfQKIMzVP7o/egJAqSQAoCVNe2he9AQgxuc+f/OWLa4DBCqCAICW8/jji6MnAAH++MfHfPyByiEAoOUsXPhi9ASgpa3fsPWn106NXgHQSABAy9m+fdfcuSujVwAt6uMf//Xu3XXRKwAaCQBoUf9z06PRE4CW8+nP/G7Nms3RKwD2IACgRc2cuSh6AtBCrrzyrqefXha9AuDlBAC0qK1bd979l6ejVwDN7hfXT7tnipf+ApVIAEBL++1vp0dPAJrXH/7w2G9+8/foFQB7JwCgpS1fvmH69BeiVwDN5bbbZ13z4weiVwC8IgEAAbwQFIrqT396/Kqr7o1eAfBqqmuG9o/eAOm89NKODu3bTJgwMHoI0JR+feMj1/7swegVAPvgBABi/PJXD0dPAJrSD66acsMND0WvANg3AQAxduzY/cl/+U30CqBpXHHF72+//cnoFQD7xSVAEObFF1/atm3n0UcPix4CvC4f/sjPn5vjJd9AqyEAINKzz64YPKjHsGG9o4cAr8WDD879xCdvXLduS/QQgAPQJnoAZPft/7qrT5+u48cPiB4CHJhvfeuO++5/LnoFwAFzAgDB6uvr77//2SOPHHpQ7y7RW4D9Mm/e6k9+8sann1kePQTgtRAAEK+2tn7KlNlDh/QaMqRX9BZgH/7zW3f88Or7tmzdGT0E4DUSAFAR6urqp06dW1tbd8QRQ6K3AHt3661PfOGKW+bOXRU9BOB1Kfc88ajoDUCjww8b/O1vvyN6BbCHGTMW/vDq+5Yv3xA9BKAJCACoOJ06tb/00pNPP21C9BCgNGPGwp/89K+LFq2NHgLQZAQAVKiRI/t8/nNnDR7cM3oIJPXnW5+45ZYZK1duih4C0MQEAFS0ceP6X/bPp44e3Td6CGSxavWm63724N+nv7Bt267oLQDNQgBAK9CvX9e3vOXQ97z72OghUFgrVmy46aYZj/z9hbVrX4reAtC8BAC0GuVyedCgHsdOHH7mmYcNGtQjeg60euvXb5kyZfb06Qvmv7B6yxaP9QSyEADQKrVtW92zZ6eBA3sMHdJr6NBegwb16NOna7duNe3btymXy9HroILU1tZt27Zz3botq1ZtWrps/ZLF65YsXbdyxcb1G7bu2lUbvQ4ggAAAAIBEqqIHAAAALUcAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASKRN9ABIrVwud+vcZWCfviMHDRk9dPjoocOGDxw08KC+Pbp2a9+uXblcboENu3fv3rjlpZUvrlmwbMncRQueW/DC3EULlqxcvmHz5ug/HgCg6ZV7nnhU9AbIpbqqakj/gScccdT5p5x26sQ3Rs95Nb+7+/bf33v39KdnbXrppegtAEDTEADQQtq1bXvUuAnvO/ut7z7z3OgtB2zGM0/91/U/nTpz+s5du6K3AACviwCAZjd2+MiPvO2dF5//9ughTeCr1/zgF3++xYEAALReAgCaS7u2bd9y/Inf+9cv9ujaLXpLE/vy1d+/9ve/275zZ/QQAOCACQBoejXt27/rjHOu/PQXooc0rws+9U9TZ06PXgEAHJjqmqH9ozdAcbRt0+Y9Z557z49vOP34E6O3NLt3nXHOoL79Hnj077trd0dvAQD2lxMAaDInv+HYW757dfSKllZbVzfxPRcsXL40eggAsF+8CAyawMA+ff/83z9J+O2/VCpVV1XN/O2fJh5yePQQAGC/CAB4Xcrl8gfOfduTN99xwpFHR2+JdOfV151yzHHRKwCAfXMJELx2fXv1/s1/fv/wg8dFD6kU53/ykr89PiN6BQDwapwAwGt06sQ3zv7D3b79/29/+u8fjxs+MnoFAPBqBAAcsHK5/Nl/uOSmK/9v9JBK9Lfr/6d7l67RKwCAVyQA4MB0qqn5/XevvvxD/xg9pHL94mvfjp4AALwi7wGAA9CvV+9ZN90+esiw6CEVbWj/gYtXLH963tzoIQDAXrgJGPbXyEFDpt/4h+gVrcbB5735xQ3ro1cAAC/nBAD2y/gRox7+5c3RK1qTPj163v7gA9ErAICXcw8A7NuEkaMf/MXvole0Mhedcc6IQYOjVwAAL+cEAPZh9JBh0264KXpFq9SvV+8/3T8legUAsAcnAPBqBvTp+8ivbole0Vqdd/Kb+/bsFb0CANiDAIBX1LVT56duviN6Rev2rjPPjZ4AAOxBAMDeVVdV3fLdq6NXtHr/dsnHy+Vy9AoAoJEAgL376j//y1HjJkSvKIJRQ4ZGTwAAGgkA2ItzJ5/6T+98b/SKgjjzhMnREwCARgIAXm5o/wG/+Np/Ra8ojg9f8M7oCQBAIwEAe6iuqrr1qp9GryiUQX37dWjfPnoFANBAAMAeLnvX+wf26Re9omgG9ukbPQEAaCAAoNHIwUO+fOknolcU0Jghw6MnAAANBAA0+tU3vhs9oZjGjxwVPQEAaCAAoMG5k08dM9QP1c1i3AgBAACVQgBAqVQqdWjf3pN/ms+owV4FAACVQgBAqVQqfei8C6MnFJmbgAGgcggAKHXu2OnrH/909Ioi6961W/QEAKCBAIDSB869IHpCwVWVy9ETAIAGAoDs2rdr97XLPhW9ouB2794dPQEAaCAAyO7MSZOjJxTf2o0boicAAA0EANl999NXRE8ovqWrVkZPAAAaCABSGzN0eLcuXaJXFN/8JYuiJwAADQQAqbn9t2XMWfhC9AQAoIEAIK/q6up/eud7o1ek8JwAAICKIQDIa+ywEdETspi/ZHH0BACggQAgr3Mnvyl6QhbL16yKngAANBAA5HXZu94XPSGFuvr6Ldu2Ra8AABoIAJLq1rlLxw410StSuOHW30dPAAAaCQCSGjdiVPSELO7821+jJwAAjQQASb352OOjJ2Qxa86z0RMAgEYCgKS8AaDFvLh+XfQEAKCRACCjTjUde3XvEb0ihZvvubM+egMA8L8JADIaM3RY9IQsbpt6X/QEAGAPAoCMTj7muOgJWcyc/Uz0BABgDwKAjN571nnRE7JY+eKa6AkAwB4EAOl0aN9++MDB0StSuGva1Lr6uugVAMAeBADpjBw0JHpCFn+8/57oCQDAywkA0pl05BuiJ2Qx/elZ0RMAgJcTAKRz0RlnR0/IYtmqldETAICXEwDk0q5N28PHjItekcK0J2burq2NXgEAvJwAIJchAwZGT8ji5nvuip4AAOyFACCX4w8/MnpCFg/Peix6AgCwFwKAXC588xnRE7JYtGJZ9AQAYC8EAIlUV1d7BFDLeHLuczt37YpeAQDshQAgkUF9+kVPyOJ3d98ePQEA2DsBQCLHHHJY9IQsHnzs0egJAMDeCQASeespp0VPyGL+0sXREwCAvRMAZFFVLp85aXL0ihQWLl+6fceO6BUAwN4JALLo1/ug6AlZ/Pr2P0dPAABekQAgi6PGHRI9IYsHZjwSPQEAeEUCgCzOOenU6AlZzF24IHoCAPCKBAAplEuld5x+ZvSKFNZt3PDStq3RKwCAVyQASKF3j57RE7K44dY/RE8AAF6NACCFw8eMjZ6QxZRHpkVPAABejQAghTM8ALSlzH5hXvQEAODVCABSuPj8t0dPSKG2tnbjS5ujVwAAr0YAUHw9unaNnpDFdX+8KXoCALAPAoDimzByTPSELO566MHoCQDAPggAiu+0N06KnpDFU8/PiZ4AAOyDAKD4PnTe26InZLF2w/roCQDAPggACq5Lx06dO3aKXpHCjXf+OXoCALBvAoCCGzt8RPSELG6f+kD0BABg3wQABXfiUROjJ2Tx+LNPR08AAPZNAFBw50w+NXpCFqvWrY2eAADsmwCgyKrK5cPHjI1ekcL3fnld9AQAYL8IAIrM7b8t5pZ7746eAADsFwFAkfXu0SN6QhZzFsyPngAA7BcBQJH17dk7ekIK//GTH9bV10evAAD2iwCgyPr06hU9IYXf3nVb9AQAYH8JAIqsV7fu0ROKb9oTM1e8uDp6BQCwvwQAReYm4Bbw1R/9IHoCAHAABABF1rZNm+gJBbfyxTUzvf8LAFoVAUCR1dbWRU8ouEv/40vREwCAAyMAKLIt27ZGTyiyJStXPPjYo9ErAIADIwAosnUbN0RPKLJ/+PJnoycAAAdMAFBkq9atjZ5QWHc/NPWxZ5+JXgEAHDABQJGtfHFN9ITC+vSV34ieAAC8FgKAIlu93glAs7j8e99aIa4AoHUSABTZ5i1boicU0JKVK37+p5ujVwAAr5EAoMjq6+unPT4zekXRXPCpS+vqPF8VAForAUDB/eG+u6MnFMpl3/jygmVLo1cAAK+dAKDgps70oPom86f77/ntXbdFrwAAXhcBQMEtWO7n6qaxc9euy775legVAMDrVV0ztH/0BmhG9fX1nWs6Tjzk8Oghrd4b3v3WtRvWR68AAF4vJwAU3y9v+2P0hFbvzH++ePHK5dErAIAmIAAovucXL/TQ+tfjg1/8zPSnn4xeAQA0DQFACp/69teiJ7RWn/jWv9829f7oFQBAkxEApHDv9Ic9uv41uPx7//nr2/8UvQIAaEoCgBTq6ure+a8fj17Rynz6ym/87A83Ra8AAJqYACCL+x99ZObsp6JXtBqXfO2KX/z5lugVAEDTEwAk8uEvfz56Qutw4acvu/meu6JXAADNwnsASGTTlpcWr1h+9omnRA+paJM++M4ZzzgqAYDCEgDk8vS8uaOHDBs3YlT0kEr09Lw5J3zwoiUrV0QPAQCakUuASOdj3/zKslUro1dUnCuvv/aUj7xv3cYN0UMAgOZV7nniUdEboKX17Nrt+dvui15RQc79xEcfeuKx6BUAQEtwAkBG6zZtHPfW06NXVISb7rlz+JmTffsHgDycAJBXj67d7r/214P75b0N5rxP/uO0x2dGrwAAWpQTAPJav2njse9928333Bk9JMCXf/Tf/d/0Rt/+ASAhTwEitdq62tum3rdo+bKzT8rybNDr/njTuy7/5AMz/l5bVxu9BQAI4BIgKJVKpUF9+137lW8eM+Gw6CHN6Po/33Ll9T9bvmZV9BAAIJIAgEanHHPczd/5YfSKpvf1n/7w+lv/sHbD+ughAEA8AQB7qKqqOv24ST/8wle7d+0aveX1+vtTs/7rFz/52+Mzd+3eFb0FAKgUAgD2bsLI0R+98KL3n3NB9JAD9ujTT15z841/nfH39Zs2RW8BACqOAIBX07ZN2wkjR5114ikXn//2nt26Rc95RXMXLbjpL3fe/+jDzy14YduO7dFzAIDKJQBgf9W07zCgT59Rg4eOHTby4OEjRgwaMqhP3x7durVv265cLrfAgF27d296afPKtS8uWr5s3pJFcxctmLd40eKVy9duWL+71iN9AID9IgAAACARLwIDAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCICAAAAEhEAAACQiAAAAIBEBAAAACQiAAAAIBEBAAAAiQgAAABIRAAAAEAiAgAAABIRAAAAkIgAAACARAQAAAAkIgAAACARAQAAAIkIAAAASEQAAABAIgIAAAASEQAAAJCIAAAAgEQEAAAAJCIAAAAgEQEAAACJCAAAAEhEAAAAQCL/Dy5vGur8C5n2AAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI2LTEyLTE4VDEzOjExOjE0KzAwOjAwrWdIAgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNi0xMi0xOFQxMzoxMToxNCswMDowMNw68L4AAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjYtMTItMThUMTM6MTE6MTQrMDA6MDCLL9FhAAAAAElFTkSuQmCC
````

## assets/mark.svg

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><rect width="1024" height="1024" fill="#123D32"/><g fill="#CBF5A4" transform="translate(134,0) skewX(-14)"><rect x="286" y="258" width="476" height="116" rx="43"/><rect x="286" y="449" width="348" height="116" rx="43"/><rect x="286" y="640" width="120" height="120" rx="43" fill="#FFFFFF"/></g></svg>
````

## src/components/RestTimer.tsx

````tsx
import { useEffect, useState } from 'react'
import { Vibration } from 'react-native'
import { clock } from '../services/math'
import { RowBox, T, Btn, useC } from './ui'
export function Timer({ start }: { start: number }) {
  const [now, tick] = useState(Date.now)
  useEffect(() => {
    const id = setInterval(() => tick(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return <T b>{clock(Math.max(0, Math.floor((now - start) / 1000)))}</T>
}
export function RestTimer({ until, set }: { until: number; set: (sec: number) => void }) {
  const c = useC(),
    [now, tick] = useState(Date.now)
  useEffect(() => {
    if (!until) return
    const timer = setInterval(() => {
      const n = Date.now()
      tick(n)
      if (n >= until) {
        clearInterval(timer)
        if (n - until < 3000) Vibration.vibrate(400)
        set(0)
      }
    }, 250)
    return () => clearInterval(timer)
  }, [until, set])
  const left = Math.max(0, Math.ceil((until - now) / 1000))
  return until > 0 ? (
    <RowBox
      style={{
        backgroundColor: c.card,
        borderRadius: 20,
        padding: 10,
        elevation: 8,
        borderWidth: 1,
        borderColor: c.line,
      }}
    >
      <T b>Rest {clock(left)}</T>
      <Btn text="−15" on={() => set(Math.max(0, left - 15))} />
      <Btn text="+15" on={() => set(left + 15)} />
      <Btn text="Skip" main on={() => set(0)} />
    </RowBox>
  ) : null
}
````

## src/components/SetRow.tsx

````tsx
import { useState, useEffect } from 'react'
import { View, Pressable, TextInput } from 'react-native'
import { Check, Trophy } from '../icons'
import Animated, { ZoomIn } from 'react-native-reanimated'
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable'
import { useC, T, Btn, RowBox } from './ui'
import { measure, round } from '../services/math'
import { fieldsFor, pretty, setValues } from '../services/training'
import type { Row } from '../db'
export const labels = (imperial: boolean): Record<string, string> => ({
  weight_kg: imperial ? 'lb' : 'kg',
  distance_m: imperial ? 'mi' : 'km',
  duration_seconds: 'sec',
  reps: 'reps',
  rpe: 'RPE',
})
export function checkSet(s: Row, t: string) {
  for (const k of fieldsFor(t)) {
    const v = s[k]
    if (
      v == null ||
      !Number.isFinite(v) ||
      v < (k === 'weight_kg' ? 0 : 0.00001) ||
      v > ({ weight_kg: 2000, reps: 999, duration_seconds: 86400, distance_m: 2000000 }[k] || 0) ||
      (['duration_seconds', 'reps'].includes(k) && !Number.isInteger(v))
    )
      return 'Check ' + k.replace('_', ' ') + '. Use a positive value within range.'
  }
  return ''
}
export function SetRow({
  s,
  previous,
  tracking,
  imperial,
  rpe,
  onEdit,
  toggle,
  options,
  remove,
}: {
  s: Row
  previous?: Row
  tracking: string
  imperial: boolean
  rpe: boolean
  onEdit: (v: Row) => void
  toggle: () => void
  options: () => void
  remove: () => void
}) {
  const c = useC(),
    u = (k: string) => {
      const m = measure(k, imperial)
      return { ...m, fmt: (v: number, p = 1) => round(m.display(v), p) + m.label }
    }
  const keys = [...fieldsFor(tracking), ...(rpe ? ['rpe'] : [])],
    asText = (k: string) =>
      s[k] == null
        ? ''
        : String(
            k === 'weight_kg'
              ? round(u('kg').display(s[k]), 2)
              : k === 'distance_m'
                ? round(u('km').display(s[k] / 1000), 3)
                : s[k],
          )
  const [local, set] = useState<Row>({}),
    [error, err] = useState('')
  useEffect(() => {
    set({})
    err('')
  }, [s.id, imperial, s.is_completed])
  const change = (k: string, input: string) => {
    const str = input.replace(',', '.'),
      n =
        k === 'weight_kg'
          ? u('kg').store(+str)
          : k === 'distance_m'
            ? u('km').store(+str) * 1000
            : +str
    if (
      str &&
      (!/^\d*\.?\d*$/.test(str) ||
        !Number.isFinite(n) ||
        n < 0 ||
        (k === 'rpe' && (n < 1 || n > 10)) ||
        (k === 'reps' && (n > 999 || !Number.isInteger(n))) ||
        (k === 'weight_kg' && n > 2000) ||
        (k === 'duration_seconds' && (!Number.isInteger(n) || n > 86400)) ||
        (k === 'distance_m' && n > 2000000))
    ) {
      err('Out of range · ' + labels(imperial)[k])
      return
    }
    err('')
    set({ ...local, [k]: str })
    onEdit({ [k]: str && str !== '.' ? round(n, k === 'weight_kg' ? 3 : 5) : null })
  }
  return (
    <Swipeable renderRightActions={() => <Btn text="Delete" danger on={remove} />}>
      <View
        style={{
          backgroundColor: s.is_completed ? c.soft : c.card,
          borderRadius: 12,
          paddingVertical: 3,
        }}
      >
        <RowBox style={{ gap: 3 }}>
          <Pressable
            accessibilityLabel={'Set ' + s.set_number + ' options'}
            onPress={options}
            onLongPress={options}
            style={{ width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}
          >
            <T b size={14}>
              {s.set_type === 'normal' ? '' : s.set_type[0].toUpperCase()}
              {s.set_number}
            </T>
            {!!s.is_pr && (
              <Animated.View entering={ZoomIn.springify()}>
                <Trophy size={16} color={c.other} />
              </Animated.View>
            )}
          </Pressable>
          <Pressable
            accessibilityLabel="Copy previous set"
            disabled={!previous}
            onPress={() => {
              if (previous) {
                set({})
                err('')
                onEdit(setValues(previous))
              }
            }}
            style={{ minWidth: 48, flex: 1.3, minHeight: 48, justifyContent: 'center' }}
          >
            <T center m size={12}>
              {previous ? pretty(previous, u) : '—'}
            </T>
          </Pressable>
          {keys.map((k) => (
            <TextInput
              key={k}
              accessibilityLabel={labels(imperial)[k] + ' set ' + s.set_number}
              value={local[k] ?? asText(k)}
              onChangeText={(v) => change(k, v)}
              onBlur={() => set((old) => ({ ...old, [k]: undefined }))}
              selectTextOnFocus
              keyboardType={['reps', 'duration_seconds'].includes(k) ? 'number-pad' : 'decimal-pad'}
              placeholder={labels(imperial)[k]}
              placeholderTextColor={c.muted}
              style={{
                flex: 1,
                minHeight: 48,
                paddingHorizontal: 0,
                textAlign: 'center',
                fontSize: 15,
                color: c.ink,
                backgroundColor: s.is_completed ? c.card : c.soft,
                borderRadius: 10,
              }}
            />
          ))}
          <Pressable
            accessibilityLabel={'Complete set ' + s.set_number}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: !!s.is_completed }}
            onPress={() => {
              const msg = s.is_completed ? '' : checkSet(s, tracking)
              err(msg)
              if (!msg) toggle()
            }}
            style={{
              width: 48,
              height: 48,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 12,
              backgroundColor: s.is_completed ? c.accent : c.line,
            }}
          >
            <Check color={s.is_completed ? c.on : c.muted} />
          </Pressable>
        </RowBox>
        {!!error && (
          <T size={13} color={c.danger}>
            {error}
          </T>
        )}
      </View>
    </Swipeable>
  )
}
````

## src/components/ui.tsx

````tsx
import { useContext, createContext, useState, useEffect, type ReactNode } from 'react'
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Modal,
  StyleSheet,
  type ViewStyle,
} from 'react-native'
import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { isMatch, format, parseISO } from 'date-fns'
import Animated, {
  FadeInDown,
  useSharedValue,
  withTiming,
  useAnimatedProps,
} from 'react-native-reanimated'
import Svg, { Circle } from 'react-native-svg'
import { LineChart, PieChart } from 'react-native-gifted-charts'
import { ChevronLeft, ChevronRight, Check } from '../icons'
import { store, fail, type Row } from '../db'
import { date, shift, round, ranges, type Point } from '../services/math'
export const scale = {
  spacing: [4, 8, 12, 16, 20, 28, 40],
  font: [12, 14, 16, 20, 24, 32, 40],
  radii: [10, 16, 24, 50],
}
export const light = {
  bg: '#F3F4F0',
  card: '#FFFFFF',
  ink: '#162923',
  muted: '#576760',
  line: '#DDE4DF',
  soft: '#E8EFEB',
  accent: '#076950',
  on: '#FFFFFF',
  danger: '#AD302E',
  other: '#B35D17',
  dark: false,
}
export const dark = {
  bg: '#0F1715',
  card: '#192520',
  ink: '#F2F8F4',
  muted: '#ADC0B8',
  line: '#34453E',
  soft: '#263831',
  accent: '#A9F5CC',
  on: '#103427',
  danger: '#FFABA8',
  other: '#FFBC79',
  dark: true,
}
export const Palette = createContext(light),
  useC = () => useContext(Palette)
export function usePage() {
  const nav = useNavigation<any>(),
    route = useRoute<any>(),
    focused = useIsFocused()
  const rev = store((s) => (focused ? s.rev : -1))
  return {
    nav,
    rev,
    params: (route.params || {}) as Row,
    go: (key: string, params: Row = {}) => nav.navigate(key, params),
    back: () => nav.goBack(),
  }
}
type Kids = { children?: ReactNode; style?: ViewStyle }
export function T({
  children,
  size = 16,
  b = false,
  m = false,
  color,
  center = false,
  style,
}: Kids & { size?: number; b?: boolean; m?: boolean; color?: string; center?: boolean }) {
  const c = useC()
  return (
    <Text
      style={[
        {
          color: color || (m ? c.muted : c.ink),
          fontSize: size,
          fontWeight: b ? '700' : '400',
          letterSpacing: size >= 24 ? -0.9 : 0,
          textAlign: center ? 'center' : 'left',
          fontVariant: ['tabular-nums'],
        },
        style,
      ]}
    >
      {children}
    </Text>
  )
}
export const RowBox = ({ children, style }: Kids) => (
  <View
    style={[
      { flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'space-between' },
      style,
    ]}
  >
    {children}
  </View>
)
export const Flex = ({ children, style }: Kids) => (
  <View style={[{ flex: 1, gap: 4 }, style]}>{children}</View>
)
export function Card({ children, style }: Kids) {
  const c = useC()
  return (
    <View
      style={[
        {
          padding: 16,
          borderRadius: scale.radii[2],
          gap: 12,
          backgroundColor: c.card,
          borderColor: c.line,
          borderWidth: StyleSheet.hairlineWidth,
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}
export function Title({ children, action, on }: Kids & { action?: string; on?: () => void }) {
  return (
    <RowBox style={{ marginTop: 6 }}>
      <Flex>
        <T size={20} b>
          {children}
        </T>
      </Flex>
      {action && on ? <Btn text={action} flat on={on} /> : null}
    </RowBox>
  )
}
export function ask(title: string, message: string, fn: () => void, label = 'Delete') {
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    {
      text: label,
      style: 'destructive',
      onPress: () => {
        try {
          fn()
        } catch (e) {
          fail(e)
        }
      },
    },
  ])
}
export function Btn({
  text,
  on,
  main,
  flat,
  danger,
  icon,
  style,
  label,
  disabled,
  long,
}: {
  text?: string
  on: () => unknown
  main?: boolean
  flat?: boolean
  danger?: boolean
  icon?: ReactNode
  style?: ViewStyle
  label?: string
  disabled?: boolean
  long?: () => void
}) {
  const c = useC()
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label || text}
      disabled={disabled}
      onLongPress={long}
      onPress={() => {
        try {
          Promise.resolve(on()).catch(fail)
        } catch (e) {
          fail(e)
        }
      }}
      style={({ pressed }) => [
        {
          minHeight: 48,
          minWidth: 48,
          paddingHorizontal: flat ? 6 : 14,
          paddingVertical: 9,
          borderRadius: 16,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: main ? c.accent : flat ? 'transparent' : c.soft,
          flexDirection: 'row',
          gap: 6,
          opacity: disabled ? 0.45 : pressed ? 0.65 : 1,
        },
        style,
      ]}
    >
      {icon}
      {text ? (
        <T
          b
          center
          size={15}
          style={{ flexShrink: 1 }}
          color={danger ? c.danger : main ? c.on : c.accent}
        >
          {text}
        </T>
      ) : null}
    </Pressable>
  )
}
export function Link({
  title,
  sub,
  on,
  right,
  icon,
}: {
  title: string
  sub?: string
  on: () => void
  right?: ReactNode
  icon?: ReactNode
}) {
  const c = useC()
  return (
    <Pressable
      accessibilityRole="button"
      onPress={on}
      style={({ pressed }) => ({
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        minHeight: 58,
        paddingVertical: 6,
        opacity: pressed ? 0.6 : 1,
      })}
    >
      {icon}
      <Flex>
        <T b>{title}</T>
        {sub ? (
          <T m size={14}>
            {sub}
          </T>
        ) : null}
      </Flex>
      {right || <ChevronRight size={20} color={c.muted} />}
    </Pressable>
  )
}
export function Page({
  children,
  title,
  kicker,
  action,
  back = false,
  fixed,
  plain = false,
}: Kids & {
  title?: string
  kicker?: string
  action?: ReactNode
  back?: boolean
  fixed?: ReactNode
  plain?: boolean
}) {
  const c = useC(),
    nav = useNavigation<any>(),
    safe = useSafeAreaInsets()
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: c.bg, paddingTop: safe.top }}
    >
      {(title || action || back) && (
        <RowBox style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
          {back && (
            <Btn
              label="Go back"
              flat
              on={() => nav.goBack()}
              icon={<ChevronLeft color={c.ink} />}
            />
          )}
          <Flex>
            {kicker && (
              <T size={12} b color={c.accent}>
                {kicker.toUpperCase()}
              </T>
            )}
            <T b size={back ? 24 : 32}>
              {title}
            </T>
          </Flex>
          {action}
        </RowBox>
      )}
      {fixed}
      {plain ? (
        children
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 6,
            paddingBottom: safe.bottom + 120,
            gap: 14,
          }}
        >
          <Animated.View entering={FadeInDown.duration(180)} style={{ gap: 14 }}>
            {children}
          </Animated.View>
        </ScrollView>
      )}
    </KeyboardAvoidingView>
  )
}
export function Sheet({
  open,
  close,
  children,
  title,
}: Kids & { open: boolean; close: () => void; title: string }) {
  const c = useC()
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#07191288' }}
      >
        <Pressable accessibilityLabel="Close sheet" style={{ flex: 1 }} onPress={close} />
        <View
          style={{
            maxHeight: '90%',
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            backgroundColor: c.card,
            paddingHorizontal: 20,
            paddingBottom: 30,
          }}
        >
          <Title action="Close" on={close}>
            {title}
          </Title>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ gap: 12, paddingVertical: 10 }}
          >
            {open ? children : null}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}
export function Input({
  value,
  set,
  label,
  num,
  style,
  multi,
  blur,
  placeholder,
}: {
  value: string
  set: (s: string) => void
  label: string
  num?: boolean
  style?: ViewStyle
  multi?: boolean
  blur?: () => void
  placeholder?: string
}) {
  const c = useC()
  return (
    <TextInput
      value={value}
      accessibilityLabel={label}
      placeholder={placeholder ?? label}
      placeholderTextColor={c.muted}
      multiline={multi}
      onBlur={blur}
      keyboardType={num ? 'decimal-pad' : 'default'}
      onChangeText={(s) => set(num ? s.replace(',', '.') : s)}
      style={[
        {
          backgroundColor: c.soft,
          color: c.ink,
          minHeight: multi ? 90 : 48,
          borderRadius: 12,
          paddingHorizontal: 12,
          fontSize: 16,
          paddingVertical: 10,
        },
        style,
      ]}
    />
  )
}
export function Chips({
  items,
  value,
  set,
  wrap = false,
}: {
  items: readonly string[]
  value: string
  set: (s: string) => void
  wrap?: boolean
}) {
  const checkColor = useC().on
  const child = items.map((i) => (
    <Btn
      key={i}
      text={i.replaceAll('_', ' ')}
      main={value === i}
      icon={value === i ? <Check size={14} color={checkColor} /> : undefined}
      on={() => set(i)}
    />
  ))
  return wrap ? (
    <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>{child}</View>
  ) : (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 6 }}
    >
      {child}
    </ScrollView>
  )
}
export function Range({ value, set }: { value: string; set: (s: string) => void }) {
  return <Chips items={ranges} value={value} set={set} />
}
export function Day({ value, set }: { value: string; set: (v: string) => void }) {
  const c = useC()
  const [edit, show] = useState(false)
  return (
    <>
      <RowBox>
        <Btn
          label="Previous day"
          icon={<ChevronLeft color={c.ink} />}
          on={() => set(shift(value, -1))}
        />
        <Btn
          text={value === date() ? 'Today' : format(parseISO(value), 'EEE, d MMM yyyy')}
          flat
          on={() => show(true)}
        />
        <Btn
          label="Next day"
          disabled={value >= date()}
          icon={<ChevronRight color={c.ink} />}
          on={() => set(shift(value, 1))}
        />
      </RowBox>
      <Sheet open={edit} close={() => show(false)} title="Go to date">
        <Form
          fields={[dayField()]}
          defaults={{ date: value }}
          submit="Go"
          save={(v) => {
            set(v.date)
            show(false)
          }}
        />
        <Btn
          text="Today"
          on={() => {
            set(date())
            show(false)
          }}
        />
      </Sheet>
    </>
  )
}
export type Field = {
  k: string
  l: string
  optional?: boolean
  range?: [number, number]
  whole?: boolean
  items?: readonly string[]
  date?: boolean
  time?: boolean
  future?: boolean
  multi?: boolean
}
export const field = (k: string, l: string, optional = false): Field => ({ k, l, optional })
export const num = (
  k: string,
  l: string,
  min = 0,
  max = 100000,
  optional = false,
  whole = false,
): Field => ({ k, l, range: [min, max], optional, whole })
export const choice = (k: string, l: string, items: readonly string[]): Field => ({ k, l, items })
export const dayField = (k = 'date', l = 'Date', optional = false, future = false): Field => ({
  k,
  l,
  date: true,
  optional,
  future,
})
export const notes: Field = { k: 'notes', l: 'Notes', optional: true, multi: true }
export function validate(f: Field, s: string) {
  if (!s) return f.optional ? true : 'Please enter ' + f.l.toLowerCase()
  if (f.range) {
    const [a, b] = f.range
    if (!z.coerce.number().min(a).max(b).safeParse(s).success || (f.whole && !Number.isInteger(+s)))
      return 'Enter ' + (f.whole ? 'a whole number ' : '') + 'from ' + a + ' to ' + b
  }
  if (
    f.date &&
    (!/^\d{4}-\d\d-\d\d$/.test(s) ||
      !isMatch(s, 'yyyy-MM-dd') ||
      s < '1900-01-01' ||
      (!f.future && s > date()))
  )
    return 'Use YYYY-MM-DD' + (f.future ? '' : ' on or before today')
  if (f.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) return 'Use 24-hour time, HH:mm'
  if (f.items && !f.items.includes(s)) return 'Pick one option'
  return (
    z
      .string()
      .max(f.multi ? 3000 : 150)
      .safeParse(s).success || 'Shorten this entry'
  )
}
export function Form({
  fields,
  defaults = {},
  save,
  submit = 'Save',
  children,
  watchChange,
}: Kids & {
  fields: Field[]
  defaults?: Row
  save: (data: Row) => unknown
  submit?: string
  watchChange?: (k: string, v: string) => void
}) {
  const c = useC(),
    [error, err] = useState('')
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<Record<string, string>>({
    defaultValues: Object.fromEntries(
      fields.map((f) => [f.k, String(defaults[f.k] ?? f.items?.[0] ?? '')]),
    ),
  })
  return (
    <View style={{ gap: 14 }}>
      {fields.map((f) => (
        <Controller
          key={f.k}
          control={control}
          name={f.k}
          rules={{ validate: (v) => validate(f, (v || '').trim()) }}
          render={({ field: { value, onChange }, fieldState }) => {
            const update = (s: string) => {
              onChange(s)
              watchChange?.(f.k, s)
            }
            return (
              <View style={{ gap: 6 }}>
                <T b size={14}>
                  {f.l}
                  {f.optional ? '  ·  optional' : ''}
                </T>
                {f.items ? (
                  <Chips value={value} set={update} items={f.items} wrap={f.items.length < 7} />
                ) : (
                  <Input
                    label={f.l}
                    value={value || ''}
                    set={update}
                    num={!!f.range}
                    multi={f.multi}
                    placeholder={f.date ? 'YYYY-MM-DD' : f.time ? 'HH:mm' : f.l}
                  />
                )}
                {fieldState.error && <T color={c.danger}>{fieldState.error.message}</T>}
              </View>
            )
          }}
        />
      ))}
      {children}
      {!!error && <T color={c.danger}>{error}</T>}
      <Btn
        main
        disabled={isSubmitting}
        text={submit}
        on={handleSubmit(async (v) => {
          err('')
          try {
            await save(
              Object.fromEntries(
                fields.map((f) => {
                  const s = v[f.k]?.trim()
                  return [f.k, !s ? null : f.range ? Number(s) : s]
                }),
              ),
            )
          } catch (e) {
            err(e instanceof Error ? e.message : String(e))
          }
        })}
      />
    </View>
  )
}
export function Bar({
  label,
  value,
  max,
  unit = '',
  digits = 0,
}: {
  label: string
  value: number
  max: number
  unit?: string
  digits?: number
}) {
  const c = useC()
  return (
    <View style={{ gap: 8 }}>
      <RowBox>
        <Flex>
          <T b size={14}>
            {label}
          </T>
        </Flex>
        <T m size={14}>
          {round(value, digits)} / {round(max, digits)} {unit}
        </T>
      </RowBox>
      <View style={{ height: 9, borderRadius: 8, backgroundColor: c.line }}>
        <View
          style={{
            backgroundColor: c.accent,
            height: 9,
            width: (Math.min(100, Math.max(0, (value / (max || 1)) * 100)) + '%') as any,
            borderRadius: 8,
          }}
        />
      </View>
    </View>
  )
}
const Arc = Animated.createAnimatedComponent(Circle)
export function Ring({ value, max }: { value: number; max: number }) {
  const c = useC(),
    v = useSharedValue(0)
  useEffect(() => {
    v.value = withTiming(Math.min(1, value / max), { duration: 500 })
  }, [value, max])
  const a = useAnimatedProps(() => ({ strokeDashoffset: 264 * (1 - v.value) }))
  return (
    <View
      accessible
      accessibilityLabel={value + ' of ' + max + ' workouts'}
      style={{ width: 100, height: 100, alignItems: 'center', justifyContent: 'center' }}
    >
      <Svg width={100} height={100} style={{ position: 'absolute' }}>
        <Circle cx={50} cy={50} r={42} stroke={c.line} strokeWidth={10} fill="none" />
        <Arc
          cx={50}
          cy={50}
          r={42}
          stroke={c.accent}
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={[264, 264]}
          transform="rotate(-90 50 50)"
          animatedProps={a}
        />
      </Svg>
      <T b size={22}>
        {value}/{max}
      </T>
    </View>
  )
}
export function Chart({
  points,
  other,
  label,
  second,
  unit = '',
  empty = 'Log an entry to start this chart.',
}: {
  points: Point[]
  other?: Point[]
  label: string
  second?: string
  unit?: string
  empty?: string
}) {
  const c = useC(),
    [w, width] = useState(0)
  const step = Math.max(1, Math.ceil(points.length / 120)),
    subset = (p: Point[]) =>
      p
        .filter((_, i) => i % step === 0 || i === p.length - 1)
        .map((p) => ({ value: round(p.value, 2) }))
  const data = subset(points),
    last = points.at(-1)
  return (
    <View
      onLayout={(e) => width(e.nativeEvent.layout.width)}
      style={{ gap: 8, overflow: 'hidden' }}
    >
      <T b>
        {label}
        {last ? '  ·  ' + round(last.value, 2) + ' ' + unit : ''}
      </T>
      {second && other?.length ? (
        <T size={14} color={c.other}>
          Dashed line · {second} · {round(other.at(-1)!.value, 2)}
        </T>
      ) : null}
      {!last ? (
        <T m>{empty}</T>
      ) : (
        <>
          {w > 100 && (
            <LineChart
              key={w + '-' + label + '-' + points.length}
              width={w - 65}
              height={138}
              initialSpacing={8}
              endSpacing={10}
              data={data}
              data2={other?.length ? subset(other) : undefined}
              color={c.accent}
              color2={c.other}
              strokeDashArray2={[5, 4]}
              thickness={2.5}
              hideDataPoints={data.length > 25}
              dataPointsRadius={3}
              dataPointsColor={c.accent}
              dataPointsColor2={c.other}
              adjustToWidth
              disableScroll
              noOfSections={4}
              yAxisLabelWidth={50}
              yAxisTextStyle={{ color: c.muted, fontSize: 11 }}
              hideRules={false}
              rulesColor={c.line}
              xAxisColor={c.line}
              yAxisThickness={0}
              hideAxesAndRules={false}
              xAxisLabelsHeight={1}
              maxValue={Math.max(
                1,
                Math.ceil(
                  Math.max(
                    ...data.map((d) => d.value),
                    ...subset(other || []).map((d) => d.value),
                  ) * 1.1,
                ),
              )}
              roundToDigits={1}
            />
          )}
          <RowBox>
            <T m size={12}>
              {points[0].date}
            </T>
            <T m size={12}>
              {last.date}
            </T>
          </RowBox>
        </>
      )}
    </View>
  )
}
export function Donut({ items }: { items: [string, number][] }) {
  const c = useC(),
    colors = [c.accent, c.other, '#7F87DE', '#D86887', '#4598B7', '#A28045', '#688553', '#B582BD']
  const data = items
    .map(([text, value], i) => ({ text, value, color: colors[i % colors.length] }))
    .filter((r) => r.value > 0)
  return data.length ? (
    <RowBox>
      <PieChart data={data} donut radius={57} innerRadius={39} innerCircleColor={c.card} />
      <Flex>
        {data.map((i) => (
          <T key={i.text} size={14}>
            <Text style={{ color: i.color }}>● </Text>
            {i.text} · {round(i.value)}
          </T>
        ))}
      </Flex>
    </RowBox>
  ) : (
    <T m>Add entries to see the breakdown.</T>
  )
}
````

## src/db/index.ts

````typescript
import { openDatabaseSync, type SQLiteDatabase, type SQLiteBindValue } from 'expo-sqlite'
import { create } from 'zustand'
import { seed } from './seed'
import { migrate, tables } from './schema'
import {
  date,
  measure,
  records,
  progress,
  week,
  round,
  type Performance,
  type Point,
} from '../services/math'
import { Alert } from 'react-native'
export type Row = Record<string, any>
let db: SQLiteDatabase
export const store = create<{
  rev: number
  rest: number
  toast: string
  undo?: () => void
  award?: string
  active: boolean
}>(() => ({ rev: 0, rest: 0, toast: '', active: false }))
let toastTimer: ReturnType<typeof setTimeout>
export function dismissToast() {
  clearTimeout(toastTimer)
  store.setState({ toast: '', undo: undefined })
}
export function toast(message: string, undo?: () => void) {
  clearTimeout(toastTimer)
  store.setState({ toast: message, undo })
  toastTimer = setTimeout(dismissToast, 4500)
}
export function fail(e: unknown) {
  Alert.alert(
    'Could not complete that',
    String(e instanceof Error ? e.message : e).includes('UNIQUE')
      ? 'That name or entry already exists. Try another.'
      : String(e instanceof Error ? e.message : e),
  )
}
export const all = <T = Row>(sql: string, ...args: SQLiteBindValue[]) => db.getAllSync<T>(sql, args)
export const one = (sql: string, ...args: SQLiteBindValue[]): Row =>
  db.getFirstSync<Row>(sql, args) ?? {}
export const run = (sql: string, ...args: SQLiteBindValue[]) => db.runSync(sql, args)
export const val = (sql: string, ...args: SQLiteBindValue[]) => Object.values(one(sql, ...args))[0]
export function add(t: string, data: Row) {
  const keys = Object.keys(data)
  return run(
    'INSERT INTO ' + t + ' (' + keys.join(',') + ') VALUES (' + keys.map(() => '?').join(',') + ')',
    ...Object.values(data),
  ).lastInsertRowId
}
export function patch(t: string, id: number, data: Row) {
  run(
    'UPDATE ' +
      t +
      ' SET ' +
      Object.keys(data)
        .map((k) => k + '=?')
        .join(',') +
      ' WHERE id=?',
    ...Object.values(data),
    id,
  )
}
export const profile = () => one('SELECT * FROM user_profile')
export const active = () => one('SELECT * FROM workouts WHERE ended_at IS NULL')
export const pref = (k: string, d = '') =>
  String(val('SELECT value FROM settings WHERE key=?', k) ?? d)
export const setPref = (k: string, v: string | number) =>
  run('INSERT OR REPLACE INTO settings(key,value) VALUES(?,?)', k, String(v))
export function converter() {
  const imperial = profile().unit_system === 'imperial'
  return (u: string) => {
    const m = measure(u, imperial)
    return { ...m, fmt: (n: number, p = 1) => round(m.display(n), p) + ' ' + m.label }
  }
}
export const latestWeight = () =>
  val(
    'SELECT weight_kg FROM body_metrics WHERE weight_kg IS NOT NULL ORDER BY date DESC,id DESC LIMIT 1',
  ) as number | undefined
export function recalc(ex: number) {
  const sets = all<Performance & { pr_reason: string | null }>(
    'SELECT * FROM performances WHERE exercise_id=? ORDER BY started_at,workout_id,completed_at,id',
    ex,
  )
  const { badges } = records(sets)
  for (const s of sets) {
    const reason = badges.get(s.id)?.join(' · ') ?? null
    if (s.pr_reason !== reason) patch('sets', s.id, { pr_reason: reason, is_pr: +!!reason })
  }
}
export function goalPoints(g: Row): Point[] {
  const today = date(),
    id = g.exercise_id
  switch (g.type) {
    case 'body_weight':
      return all(
        'SELECT date,weight_kg value FROM body_metrics WHERE weight_kg IS NOT NULL ORDER BY date,id',
      )
    case 'exercise_weight':
    case 'exercise_reps':
      return all(
        'SELECT date,max(' +
          (g.type === 'exercise_weight' ? 'weight_kg' : 'reps') +
          ") value FROM performances WHERE exercise_id=? AND ended_at IS NOT NULL AND set_type!='warmup' GROUP BY date ORDER BY date",
        id,
      )
    case 'distance':
      return all(
        'SELECT date,max(distance_m)/1000 value FROM performances WHERE ended_at IS NOT NULL AND distance_m>0 GROUP BY date ORDER BY date',
      )
    case 'frequency': {
      const counts = new Map<string, number>()
      const sun = pref('week') === 'Sun'
      for (const r of all('SELECT date FROM workouts WHERE ended_at IS NOT NULL ORDER BY date')) {
        const k = week(r.date, sun)
        counts.set(k, (counts.get(k) || 0) + 1)
      }
      if (!counts.has(week(today, sun))) counts.set(week(today, sun), 0)
      return [...counts].map(([date, value]) => ({ date, value }))
    }
    default:
      return all('SELECT date,value FROM goal_entries WHERE goal_id=? ORDER BY date,id', g.id ?? -1)
  }
}
export function goalNow(g: Row) {
  const pts = goalPoints(g)
  return ['exercise_weight', 'exercise_reps', 'distance'].includes(g.type) && pts.length
    ? pts.reduce((m, p) => Math.max(m, p.value), 0)
    : (pts.at(-1)?.value ?? g.start_value)
}
function refreshGoals() {
  for (const g of all("SELECT * FROM goals WHERE status!='abandoned'")) {
    const current_value = goalNow(g),
      won = progress(g.start_value, g.target_value, current_value).achieved
    if (g.status === 'achieved' && g.type === 'frequency') continue
    if (current_value !== g.current_value || won !== (g.status === 'achieved'))
      patch('goals', g.id, {
        current_value,
        status: won ? 'achieved' : 'active',
        achieved_at: won ? g.achieved_at || date() : null,
        seen: won ? g.seen : 0,
      })
  }
}
export function refresh() {
  store.setState((s) => ({
    rev: s.rev + 1,
    active: !!active().id,
    award: val("SELECT title FROM goals WHERE status='achieved' AND seen=0 LIMIT 1"),
  }))
}
export function write(fn: () => void, goals = false) {
  db.withTransactionSync(() => {
    fn()
    if (goals) refreshGoals()
  })
  refresh()
}
export function reset(reseed = true) {
  for (const t of [...tables].reverse()) run('DELETE FROM ' + t)
  if (reseed) seed(add)
}
export function init() {
  db = openDatabaseSync('fittrack.db')
  db.execSync('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;')
  migrate(db, () => seed(add))
  store.setState({ rest: +pref('restUntil', '0') })
  write(() => {}, true)
}
export function trackPlan() {
  const days = all(
    'SELECT day_of_week FROM program_days d JOIN programs p ON d.program_id=p.id WHERE p.is_active=1 AND d.template_id IS NULL',
  )
  run(
    'INSERT OR REPLACE INTO schedule_history(date,rest_days) VALUES(?,?)',
    date(),
    days.map((d) => d.day_of_week).join(','),
  )
}
export const planned = (day = new Date().getDay()) =>
  one(
    'SELECT d.*,t.name FROM program_days d JOIN programs p ON p.id=d.program_id LEFT JOIN workout_templates t ON d.template_id=t.id WHERE is_active=1 AND day_of_week=?',
    day,
  )
````

## src/db/schema.ts

````typescript
const id = 'id INTEGER PRIMARY KEY AUTOINCREMENT'
const created = 'created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP'
const macros =
  'calories REAL NOT NULL CHECK(calories>=0),protein_g REAL NOT NULL DEFAULT 0 CHECK(protein_g>=0),carbs_g REAL NOT NULL DEFAULT 0 CHECK(carbs_g>=0),fat_g REAL NOT NULL DEFAULT 0 CHECK(fat_g>=0)'
const exercise = 'exercise_id INTEGER NOT NULL REFERENCES exercises(id) ON DELETE RESTRICT'
const ordered = 'order_index INTEGER NOT NULL CHECK(order_index>=0)'
const score = (name: string) => name + ' INTEGER NOT NULL CHECK(' + name + ' BETWEEN 1 AND 5)'
export const tables = [
  'user_profile',
  'exercises',
  'workout_templates',
  'template_exercises',
  'programs',
  'program_days',
  'schedule_history',
  'workouts',
  'workout_exercises',
  'sets',
  'body_metrics',
  'progress_photos',
  'goals',
  'goal_entries',
  'food_entries',
  'saved_foods',
  'water_logs',
  'sleep_logs',
  'recovery_logs',
  'reminders',
  'settings',
] as const
export const migrations = [
  `
CREATE TABLE user_profile(id INTEGER PRIMARY KEY CHECK(id=1),name TEXT NOT NULL,gender TEXT,date_of_birth TEXT NOT NULL,height_cm REAL NOT NULL CHECK(height_cm>0),activity_level REAL NOT NULL DEFAULT 1.375,unit_system TEXT NOT NULL CHECK(unit_system IN ('metric','imperial')),theme TEXT NOT NULL DEFAULT 'system' CHECK(theme IN ('system','dark','light')),primary_goal TEXT NOT NULL DEFAULT 'Stay active',weekly_target INTEGER NOT NULL DEFAULT 3 CHECK(weekly_target BETWEEN 1 AND 7),${created});
CREATE TABLE exercises(${id},name TEXT NOT NULL COLLATE NOCASE UNIQUE,category TEXT NOT NULL CHECK(category IN ('strength','cardio','bodyweight','flexibility')),primary_muscle TEXT NOT NULL,secondary_muscles TEXT,equipment TEXT NOT NULL,tracking_type TEXT NOT NULL CHECK(tracking_type IN ('weight_reps','reps_only','duration','distance_duration')),instructions TEXT NOT NULL,is_custom INTEGER NOT NULL DEFAULT 0,is_archived INTEGER NOT NULL DEFAULT 0,is_favorite INTEGER NOT NULL DEFAULT 0,rest_seconds INTEGER CHECK(rest_seconds BETWEEN 0 AND 3600));
CREATE TABLE workout_templates(${id},name TEXT NOT NULL,notes TEXT,${created});
CREATE TABLE template_exercises(${id},template_id INTEGER NOT NULL REFERENCES workout_templates(id) ON DELETE CASCADE,${exercise},${ordered},default_sets INTEGER NOT NULL DEFAULT 3 CHECK(default_sets BETWEEN 1 AND 100),default_reps INTEGER,default_weight_kg REAL,rest_seconds INTEGER,seconds REAL,metres REAL,group_key INTEGER);
CREATE TABLE programs(${id},name TEXT NOT NULL,description TEXT,weeks INTEGER NOT NULL DEFAULT 4 CHECK(weeks>0),is_active INTEGER NOT NULL DEFAULT 0,starts TEXT);
CREATE UNIQUE INDEX one_program ON programs(is_active) WHERE is_active=1;
CREATE TABLE program_days(${id},program_id INTEGER NOT NULL REFERENCES programs(id) ON DELETE CASCADE,day_of_week INTEGER NOT NULL CHECK(day_of_week BETWEEN 0 AND 6),template_id INTEGER REFERENCES workout_templates(id) ON DELETE SET NULL,UNIQUE(program_id,day_of_week));
CREATE TABLE schedule_history(date TEXT PRIMARY KEY NOT NULL,rest_days TEXT NOT NULL);
CREATE TABLE workouts(${id},name TEXT NOT NULL,started_at INTEGER NOT NULL,ended_at INTEGER CHECK(ended_at>=started_at),date TEXT NOT NULL,notes TEXT,template_id INTEGER REFERENCES workout_templates(id) ON DELETE SET NULL,perceived_effort INTEGER CHECK(perceived_effort BETWEEN 1 AND 10));
CREATE UNIQUE INDEX active_session ON workouts((1)) WHERE ended_at IS NULL;
CREATE TABLE workout_exercises(${id},workout_id INTEGER NOT NULL REFERENCES workouts(id) ON DELETE CASCADE,${exercise},${ordered},notes TEXT,group_key INTEGER,rest_seconds INTEGER);
CREATE TABLE sets(${id},workout_exercise_id INTEGER NOT NULL REFERENCES workout_exercises(id) ON DELETE CASCADE,set_number INTEGER NOT NULL CHECK(set_number>0),weight_kg REAL CHECK(weight_kg BETWEEN 0 AND 2000),reps INTEGER CHECK(reps BETWEEN 0 AND 999),duration_seconds INTEGER CHECK(duration_seconds>=0),distance_m REAL CHECK(distance_m>=0),set_type TEXT NOT NULL DEFAULT 'normal' CHECK(set_type IN ('normal','warmup','dropset','failure')),rpe REAL CHECK(rpe BETWEEN 1 AND 10),is_completed INTEGER NOT NULL DEFAULT 0,is_pr INTEGER NOT NULL DEFAULT 0,pr_reason TEXT,completed_at INTEGER);
CREATE TABLE body_metrics(${id},date TEXT NOT NULL,weight_kg REAL CHECK(weight_kg BETWEEN 20 AND 400),body_fat_percent REAL CHECK(body_fat_percent BETWEEN 0 AND 100),waist_cm REAL,chest_cm REAL,hips_cm REAL,thigh_cm REAL,arm_cm REAL,neck_cm REAL,notes TEXT,CHECK(coalesce(weight_kg,body_fat_percent,waist_cm,chest_cm,hips_cm,thigh_cm,arm_cm,neck_cm) IS NOT NULL));
CREATE TABLE progress_photos(${id},date TEXT NOT NULL,uri TEXT NOT NULL UNIQUE,pose TEXT NOT NULL CHECK(pose IN ('front','side','back')),notes TEXT);
CREATE TABLE goals(${id},type TEXT NOT NULL CHECK(type IN ('body_weight','exercise_weight','exercise_reps','distance','frequency','custom')),title TEXT NOT NULL,target_value REAL NOT NULL,start_value REAL NOT NULL,current_value REAL NOT NULL,unit TEXT NOT NULL,exercise_id INTEGER REFERENCES exercises(id),deadline TEXT,status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','achieved','abandoned')),${created},achieved_at TEXT,seen INTEGER DEFAULT 0,CHECK(start_value<>target_value));
CREATE TABLE goal_entries(${id},goal_id INTEGER NOT NULL REFERENCES goals(id) ON DELETE CASCADE,date TEXT NOT NULL,value REAL NOT NULL);
CREATE TABLE food_entries(${id},date TEXT NOT NULL,meal_type TEXT NOT NULL CHECK(meal_type IN ('breakfast','lunch','dinner','snack')),name TEXT NOT NULL,${macros},quantity REAL NOT NULL CHECK(quantity>0),serving_unit TEXT NOT NULL);
CREATE TABLE saved_foods(${id},name TEXT NOT NULL,${macros},serving_size REAL NOT NULL CHECK(serving_size>0),serving_unit TEXT NOT NULL,is_favorite INTEGER NOT NULL DEFAULT 0);
CREATE TABLE water_logs(${id},date TEXT NOT NULL,amount_ml REAL NOT NULL CHECK(amount_ml>0),logged_at INTEGER NOT NULL);
CREATE TABLE sleep_logs(${id},date TEXT NOT NULL UNIQUE,sleep_start INTEGER NOT NULL,sleep_end INTEGER NOT NULL CHECK(sleep_end>sleep_start),${score('quality')},notes TEXT);
CREATE TABLE recovery_logs(${id},date TEXT NOT NULL UNIQUE,${['energy_level', 'soreness_level', 'mood', 'stress_level'].map(score).join(',')},notes TEXT);
CREATE TABLE reminders(${id},type TEXT NOT NULL CHECK(type IN ('workout','water','weigh_in','custom')),title TEXT NOT NULL,time TEXT NOT NULL,days_of_week TEXT NOT NULL,is_enabled INTEGER NOT NULL DEFAULT 1,end_time TEXT,interval_hours INTEGER);
CREATE TABLE settings(key TEXT PRIMARY KEY NOT NULL,value TEXT NOT NULL);
`,
  `
${['workouts', 'body_metrics', 'progress_photos', 'water_logs', 'food_entries', 'sleep_logs', 'recovery_logs', 'goal_entries'].map((t) => 'CREATE INDEX ' + t + '_date ON ' + t + '(date);').join('\n')}
CREATE INDEX workout_time ON workouts(started_at);
CREATE INDEX template_use ON workouts(template_id);
CREATE INDEX tpl_members ON template_exercises(template_id,order_index);
CREATE INDEX tpl_ex ON template_exercises(exercise_id);
CREATE INDEX plan_day ON program_days(template_id);
CREATE INDEX session_ex ON workout_exercises(workout_id,order_index);
CREATE INDEX exercise_history ON workout_exercises(exercise_id,workout_id);
CREATE INDEX set_order ON sets(workout_exercise_id,set_number);
CREATE INDEX record_dates ON sets(is_pr,completed_at);
CREATE INDEX goal_ex ON goals(exercise_id);
CREATE INDEX goal_log ON goal_entries(goal_id,date);
CREATE INDEX goal_deadline ON goals(deadline);
CREATE VIEW performances AS SELECT s.*,x.workout_id,x.exercise_id,e.name,e.primary_muscle,e.tracking_type,w.started_at,w.ended_at,w.date,CASE WHEN s.set_type='warmup' THEN 0 ELSE coalesce(s.weight_kg*s.reps,0) END volume FROM sets s JOIN workout_exercises x ON x.id=s.workout_exercise_id JOIN workouts w ON w.id=x.workout_id JOIN exercises e ON e.id=x.exercise_id WHERE s.is_completed=1;
`,
]
export function migrate(
  db: {
    execSync: (sql: string) => void
    getFirstSync: (sql: string) => unknown
    withTransactionSync: (fn: () => void) => void
  },
  seed: () => void,
) {
  const version = (db.getFirstSync('PRAGMA user_version') as { user_version: number }).user_version
  if (version > migrations.length) throw Error('A newer FitTrack version is required.')
  if (version < migrations.length)
    db.withTransactionSync(() => {
      migrations.slice(version).forEach((sql) => db.execSync(sql))
      if (!version) seed()
      db.execSync('PRAGMA user_version=' + migrations.length)
    })
}
````

## src/db/seed.ts

````typescript
// Group variants that share equipment, movement cues and tracking.
const rows = `Chest|Triceps, shoulders|Barbell|Bench press,Incline bench press,Decline bench press,Floor press|Plant your feet and set your shoulders. Lower the bar toward your chest. Press evenly to straight arms.
Chest|Triceps, shoulders|Dumbbells|Dumbbell bench press,Incline dumbbell press,Decline dumbbell press,Dumbbell floor press|Hold the weights above your chest. Lower with elbows angled in. Press back up.
Chest|Shoulders|Dumbbells|Dumbbell fly,Incline fly|Lie back with elbows soft. Open your arms to a comfortable stretch. Bring the weights together.
Chest|Shoulders|Cable|Cable crossover,Low cable fly,High cable fly|Stagger your feet between cables. Sweep the handles in an arc in front of you. Return slowly.
Chest|Triceps|Machine|Chest press,Incline machine press|Set handles at chest level. Brace against the pad and press forward. Return under control.
Chest|Triceps, core|Body|Push-up,Wide push-up,Incline push-up,Decline push-up,Knee push-up,Archer push-up|Brace in a straight line with hands planted. Bend your elbows to lower your chest. Push the floor away.
Back|Biceps|Bar|Pull-up,Chin-up,Neutral grip pull-up,Wide grip pull-up|Hang with your shoulders engaged. Pull elbows down until your chin clears the bar. Lower slowly.
Back|Biceps|Barbell|Bent over row,Pendlay row,Underhand row,T-bar row|Hinge at your hips and brace. Pull the bar toward your lower ribs. Extend your arms slowly.
Back|Biceps|Dumbbells|One arm row,Chest supported row,Dumbbell row,Renegade row|Stabilise your torso. Pull the weight toward your hip without twisting. Lower to full reach.
Back|Biceps|Cable|Seated cable row,Wide cable row,Single arm cable row|Sit tall with relaxed knees. Pull the handle toward your ribs. Reach forward slowly.
Back|Biceps|Cable|Lat pulldown,Close grip pulldown,Reverse grip pulldown|Secure your thighs and reach overhead. Draw the bar toward your upper chest. Extend your arms.
Back|Glutes, hamstrings|Barbell|Deadlift,Sumo deadlift,Rack pull|Set the bar over midfoot. Brace and drive through the floor to stand. Hinge to return.
Back|Glutes|Body|Back extension,Superman,Reverse snow angel|Start face down. Lift your torso slightly while keeping your neck neutral. Pause and lower.
Shoulders|Triceps|Dumbbells|Shoulder press,Arnold press,Seated dumbbell press|Start with weights by your shoulders. Brace your ribs and press overhead. Lower gently.
Shoulders|Triceps|Barbell|Overhead press,Push press,Seated military press|Grip just outside shoulder width. Drive the bar overhead with a braced trunk. Return to your shoulders.
Shoulders|Upper back|Dumbbells|Lateral raise,Front raise,Seated lateral raise,Scaption|Stand or sit tall with soft elbows. Raise the weights to shoulder level. Lower without swinging.
Shoulders|Upper back|Cable|Face pull,High rope row|Set the rope high. Draw the ends toward your ears with elbows wide. Return slowly.
Shoulders|Upper back|Dumbbells|Reverse fly,Bent over rear delt raise|Hinge forward and brace. Open your arms wide. Lower with soft elbows.
Shoulders|Forearms|Dumbbells|Dumbbell shrug,Seated shrug|Keep arms straight. Lift shoulders toward your ears. Pause and lower without rolling.
Biceps|Forearms|Dumbbells|Dumbbell curl,Hammer curl,Incline curl,Concentration curl,Zottman curl,Alternating curl,Spider curl|Keep upper arms steady. Bend elbows to lift the weights. Slowly straighten your arms.
Biceps|Forearms|Barbell|Barbell curl,Reverse curl,EZ bar curl,Preacher curl|Set a comfortable grip. Curl without moving your shoulders. Lower under control.
Biceps|Forearms|Cable|Cable curl,Rope hammer curl,Bayesian curl|Set a low pulley. Keep elbows still as you curl the handle. Resist the return.
Triceps|Shoulders|Cable|Triceps pushdown,Rope pushdown,Reverse grip pushdown,Single arm pushdown|Pin elbows to your sides. Press the handle down until arms straighten. Return to a right angle.
Triceps|Shoulders|Dumbbells|Overhead triceps extension,Single arm overhead extension|Hold the load overhead. Bend elbows behind your head. Extend without arching.
Triceps|Shoulders|Barbell|Skull crusher,EZ bar extension|Lie down with the bar above you. Bend elbows toward your forehead. Straighten carefully.
Triceps|Chest|Body|Diamond push-up,Close grip push-up|Place hands close together below your chest. Lower with elbows tucked. Push back up.
Triceps|Chest|Bars|Dip,Triceps dip|Support yourself above the bars. Lower with elbows close to your sides. Press to the top.
Legs|Glutes, core|Barbell|Back squat,Front squat,Box squat,Pause squat,High bar squat,Low bar squat|Brace your trunk with feet planted. Bend knees and hips together. Drive through your whole foot to stand.
Legs|Glutes|Dumbbells|Goblet squat,Dumbbell squat,Dumbbell sumo squat|Hold the load close. Sit down between your hips. Stand with knees tracking over toes.
Legs|Glutes|Dumbbells|Walking lunge,Reverse lunge,Split squat,Bulgarian split squat,Forward lunge|Take a split stance. Lower your back knee toward the floor. Drive up through your front foot.
Legs|Glutes|Machine|Leg press,Hack squat,Single leg press|Set feet firmly on the platform. Bend knees while keeping hips supported. Press without locking knees.
Legs|Quadriceps|Machine|Leg extension,Single leg extension|Place the pad above your ankles. Straighten the knee. Pause and lower slowly.
Legs|Hamstrings|Machine|Seated leg curl,Lying leg curl,Standing leg curl|Place the roller behind your ankle. Curl heels toward your hips. Return slowly.
Legs|Calves|Machine|Standing calf raise,Seated calf raise,Leg press calf raise|Support the balls of your feet. Rise onto your toes. Pause then lower your heels.
Legs|Glutes|Body|Air squat,Jump squat,Prisoner squat,Sumo squat|Stand with feet planted. Lower your hips and keep your chest up. Drive upward and reset softly.
Legs|Glutes|Body|Bodyweight lunge,Alternating reverse lunge,Bodyweight split squat|Place one foot ahead of the other. Lower both knees. Press through your lead foot to rise.
Glutes|Hamstrings|Barbell|Hip thrust,Barbell glute bridge|Pad the bar across your hips. Press through your heels to extend hips. Squeeze and lower.
Glutes|Hamstrings|Barbell|Romanian deadlift,Stiff leg deadlift,Good morning|Keep a soft knee and braced back. Push hips behind you until hamstrings stretch. Stand tall.
Glutes|Hamstrings|Dumbbells|Dumbbell Romanian deadlift,Single leg deadlift|Hold weights close to your legs. Hinge at the hips. Drive hips forward to stand.
Glutes|Core|Body|Glute bridge,Single leg bridge,Frog pump|Lie on your back with knees bent. Lift hips by squeezing glutes. Pause and lower.
Glutes|Core|Body|Donkey kick,Fire hydrant,Quadruped hip extension|Start on all fours. Lift one bent leg without rotating your pelvis. Lower and switch sides.
Glutes|Hamstrings|Cable|Cable kickback,Standing hip abduction|Attach an ankle strap and hold support. Move the leg away from the body. Return slowly.
Core|Hip flexors|Body|Crunch,Bicycle crunch,Reverse crunch,Sit-up,V-up,Toe touch crunch|Lie on your back. Exhale as you bring ribs and pelvis closer. Lower slowly.
Core|Hip flexors|Body|Leg raise,Flutter kick,Scissor kick,Dead bug|Lie face up and brace your abdomen. Extend legs only as far as your back stays stable. Return.
Core|Shoulders|Bar|Hanging knee raise,Hanging leg raise,Toes to bar|Hang without swinging. Curl your pelvis and lift legs. Lower under control.
Core|Shoulders|Hold|Plank,Side plank,High plank,Hollow hold,Reverse plank|Set a stable base. Brace your abdomen and maintain alignment. Breathe steadily throughout the hold.
Core|Obliques|Cable|Cable crunch,Cable woodchop,Pallof press|Take tension on the cable. Brace your hips and move with control against resistance. Slowly reset.
Cardio|Legs|Distance|Running,Walking,Hiking,Trail running,Jogging,Sprinting|Start at an easy pace. Settle into an even stride. Slow to a walk to cool down.
Cardio|Legs|Distance|Cycling,Stationary bike,Mountain biking|Adjust your saddle. Pedal at an even cadence. Ease off resistance to finish.
Cardio|Back, legs|Distance|Rowing|Secure your feet. Push with legs then draw the handle to your ribs. Return arms first.
Cardio|Shoulders|Distance|Swimming|Begin with easy laps. Coordinate strokes with breathing. Finish at an easy pace.
Cardio|Legs|Timed|Jump rope,Jumping jacks,High knees,Butt kicks,Skater hops|Start with light steps. Keep a steady rhythm and land softly. Slow down to finish.
Cardio|Core|Timed|Mountain climbers,Bear crawl|Begin with hands under shoulders. Alternate knees toward your chest. Keep hips steady.
Cardio|Legs|Timed|Stair climbing,Step aerobics|Plant the full foot on each step. Push up and alternate legs. Keep a comfortable pace.
Cardio|Core|Body|Burpee|Squat and plant hands. Step or jump into a plank. Bring feet forward and rise.
Stretching|Hamstrings|Stretch|Seated forward fold,Standing forward fold,Wide leg fold|Soften your knees. Hinge forward until the back of the legs stretches. Breathe and ease out.
Stretching|Glutes|Stretch|Figure four stretch,Reclined pigeon|Lie on your back. Cross one ankle over the opposite thigh. Draw the thigh closer and switch.
Stretching|Hip flexors|Stretch|Kneeling hip flexor stretch,Low lunge stretch|Kneel with one foot forward. Tuck the pelvis slightly and shift forward. Hold then switch.
Stretching|Back|Stretch|Child’s pose,Extended puppy pose|Kneel with hands forward. Sink your chest toward the floor. Breathe into your back.
Stretching|Shoulders|Stretch|Cross body shoulder stretch|Bring one arm across the chest. Support it above the elbow. Hold then change sides.
Stretching|Calves|Stretch|Wall calf stretch|Place hands on a wall. Step one foot back with heel grounded. Lean forward then switch.`
export const library = rows.split('\n').flatMap((line) => {
  const [muscle, secondary, gear, names, instructions] = line.split('|')
  const tracking_type = ['Body', 'Bar', 'Bars'].includes(gear)
    ? 'reps_only'
    : ['Timed', 'Stretch', 'Hold'].includes(gear)
      ? 'duration'
      : gear === 'Distance'
        ? 'distance_duration'
        : 'weight_reps'
  return names
    .split(',')
    .map((name) => ({
      name,
      tracking_type,
      primary_muscle: muscle,
      secondary_muscles: secondary,
      instructions,
      equipment: ['Body', 'Hold', 'Stretch', 'Timed'].includes(gear)
        ? 'Bodyweight'
        : gear === 'Distance'
          ? /cycl|bike/i.test(name)
            ? 'Bicycle'
            : name === 'Rowing'
              ? 'Rower'
              : name === 'Swimming'
                ? 'Pool'
                : 'None'
          : gear,
      category:
        muscle === 'Cardio'
          ? 'cardio'
          : gear === 'Stretch'
            ? 'flexibility'
            : tracking_type === 'weight_reps'
              ? 'strength'
              : 'bodyweight',
    }))
})
export const routines: Record<string, string[]> = {
  Push: [
    'Bench press',
    'Shoulder press',
    'Incline dumbbell press',
    'Lateral raise',
    'Rope pushdown',
  ],
  Pull: ['Deadlift', 'Lat pulldown', 'Seated cable row', 'Face pull', 'Hammer curl'],
  Legs: ['Back squat', 'Romanian deadlift', 'Leg press', 'Seated leg curl', 'Standing calf raise'],
  Upper: ['Bench press', 'One arm row', 'Overhead press', 'Pull-up', 'Dumbbell curl'],
  Lower: ['Front squat', 'Hip thrust', 'Leg extension', 'Lying leg curl', 'Plank'],
  'Full body A': ['Goblet squat', 'Push-up', 'One arm row', 'Glute bridge', 'Plank'],
  'Full body B': [
    'Reverse lunge',
    'Shoulder press',
    'Lat pulldown',
    'Romanian deadlift',
    'Dead bug',
  ],
}
export const plans: Record<string, string[]> = {
  'Push / Pull / Legs · 6 days': ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', ''],
  'Upper / Lower · 4 days': ['Upper', 'Lower', '', 'Upper', 'Lower', '', ''],
  'Full body · 3 days': ['Full body A', '', 'Full body B', '', 'Full body A', '', ''],
}
export function seed(add: (table: string, data: Record<string, string | number | null>) => number) {
  const ex = new Map(library.map((e) => [e.name, add('exercises', e)])),
    tpl = new Map<string, number>()
  for (const [name, list] of Object.entries(routines)) {
    const template_id = add('workout_templates', { name })
    tpl.set(name, template_id)
    list.forEach((n, order_index) =>
      add('template_exercises', {
        template_id,
        exercise_id: ex.get(n)!,
        order_index,
        default_sets: 3,
        default_reps: n === 'Plank' ? null : 8,
        seconds: n === 'Plank' ? 30 : null,
        rest_seconds: 90,
      }),
    )
  }
  for (const [name, list] of Object.entries(plans)) {
    const program_id = add('programs', {
      name,
      description: 'Repeat weekly. Adjust sets and rest in Templates.',
    })
    list.forEach((n, i) =>
      add('program_days', {
        program_id,
        day_of_week: (i + 1) % 7,
        template_id: tpl.get(n) ?? null,
      }),
    )
  }
}
````

## src/icons.ts

````typescript
export { default as ArrowUpRight } from 'lucide-react-native/icons/arrow-up-right'
export { default as BookOpen } from 'lucide-react-native/icons/book-open'
export { default as CalendarDays } from 'lucide-react-native/icons/calendar-days'
export { default as ChartNoAxesCombined } from 'lucide-react-native/icons/chart-no-axes-combined'
export { default as Check } from 'lucide-react-native/icons/check'
export { default as ChevronLeft } from 'lucide-react-native/icons/chevron-left'
export { default as ChevronRight } from 'lucide-react-native/icons/chevron-right'
export { default as Dumbbell } from 'lucide-react-native/icons/dumbbell'
export { default as Ellipsis } from 'lucide-react-native/icons/ellipsis'
export { default as Flame } from 'lucide-react-native/icons/flame'
export { default as GripVertical } from 'lucide-react-native/icons/grip-vertical'
export { default as House } from 'lucide-react-native/icons/house'
export { default as LockKeyhole } from 'lucide-react-native/icons/lock-keyhole'
export { default as MoonStar } from 'lucide-react-native/icons/moon-star'
export { default as Scale } from 'lucide-react-native/icons/scale'
export { default as Settings2 } from 'lucide-react-native/icons/settings-2'
export { default as SlidersHorizontal } from 'lucide-react-native/icons/sliders-horizontal'
export { default as Star } from 'lucide-react-native/icons/star'
export { default as Trophy } from 'lucide-react-native/icons/trophy'
export { default as Plus } from 'lucide-react-native/icons/plus'
````

## src/screens/Body.tsx

````tsx
import { useState, useMemo } from 'react'
import { Image, View, FlatList, Pressable } from 'react-native'
import * as Picker from 'expo-image-picker'
import { File, Paths } from 'expo-file-system'
import {
  Page,
  Title,
  T,
  Card,
  Btn,
  Sheet,
  Form,
  Chips,
  RowBox,
  Flex,
  Link,
  Chart,
  Range,
  Bar,
  field,
  num,
  choice,
  dayField,
  notes,
  usePage,
  useC,
  ask,
} from '../components/ui'
import {
  one,
  all,
  add,
  patch,
  run,
  write,
  converter,
  profile,
  goalNow,
  goalPoints,
  type Row,
} from '../db'
import { round, date, shift, since, bmi, lean, moving, progress, forecast } from '../services/math'
const parts = ['Waist', 'Chest', 'Hips', 'Thigh', 'Arm', 'Neck']
const labels = ['Weight', 'Body fat', ...parts]
const keys = ['weight_kg', 'body_fat_percent', ...parts.map((p) => p.toLowerCase() + '_cm')]
const unit = (i: number) => (i === 0 ? 'kg' : i === 1 ? '%' : 'cm')
export function Body() {
  const { go, rev } = usePage(),
    u = converter(),
    [range, set] = useState('3M'),
    [metric, choose] = useState('Weight'),
    [item, edit] = useState<Row | null>(null)
  const rows = useMemo(() => all('SELECT * FROM body_metrics ORDER BY date DESC,id DESC'), [rev])
  const i = labels.indexOf(metric),
    m = u(unit(i)),
    w = u('kg'),
    weights = rows.filter((r) => r.weight_kg),
    kg = weights[0]?.weight_kg,
    old = weights.find((r) => r.date <= shift(date(), -30)),
    fat = rows.find((r) => r.body_fat_percent != null)
  const data = rows
      .slice()
      .reverse()
      .filter((r) => r[keys[i]] != null)
      .map((r) => ({ date: r.date, value: m.display(r[keys[i]]) })),
    from = since(range)
  const stat = bmi(kg, profile().height_cm)
  return (
    <Page
      title="Body"
      kicker="Measurements"
      action={<Btn main text="+ Entry" on={() => edit({ date: date() })} />}
      plain
    >
      <FlatList
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 110 }}
        data={rows}
        keyExtractor={(r) => String(r.id)}
        ListHeaderComponent={
          <View style={{ gap: 14 }}>
            {kg ? (
              <Card>
                <T m>Latest weight · {weights[0].date}</T>
                <T b size={36}>
                  {w.fmt(kg, 2)}
                </T>
                <T>
                  Since start {w.fmt(kg - weights.at(-1)!.weight_kg)} · 30 days{' '}
                  {old ? w.fmt(kg - old.weight_kg) : '—'}
                </T>
                <T>
                  BMI {round(stat.value)} · {stat.category}
                </T>
                {fat && <T>Estimated lean mass {w.fmt(lean(kg, fat.body_fat_percent))}</T>}
              </Card>
            ) : (
              <Card>
                <T b>Add your first weigh-in</T>
                <T m>Use + Entry to log any measurement.</T>
              </Card>
            )}
            <Chips items={labels} value={metric} set={choose} />
            <Range value={range} set={set} />
            <Card>
              <Chart
                points={data.filter((p) => p.date >= from)}
                label={metric}
                unit={m.label}
                other={!i ? moving(data).filter((p) => p.date >= from) : undefined}
                second="7-day average"
              />
            </Card>
            <Card>
              <Link
                title="Progress photos"
                sub="Private gallery & side by side"
                on={() => go('Photos')}
              />
              <Link title="Goals" on={() => go('Goals')} />
              <Link title="Sleep & recovery" on={() => go('Recovery')} />
            </Card>
            <Title>Measurement log</Title>
          </View>
        }
        ListEmptyComponent={<T m>Your entries will appear here.</T>}
        renderItem={({ item: r }) => (
          <Card>
            <Link
              title={r.date}
              sub={keys
                .map((k, i) => (r[k] != null ? labels[i] + ' ' + u(unit(i)).fmt(r[k], 2) : ''))
                .filter(Boolean)
                .join(' · ')}
              on={() => edit(r)}
            />
          </Card>
        )}
      />
      <Sheet open={!!item} close={() => edit(null)} title="Measurements">
        {item && (
          <>
            <Form
              fields={[
                dayField(),
                ...keys.map((k, i) => {
                  const m = u(unit(i))
                  return num(
                    k,
                    labels[i] + ' · ' + m.label,
                    Math.floor(m.display(i ? 0 : 20) * 100) / 100,
                    Math.ceil(m.display(i === 1 ? 100 : 400) * 100) / 100,
                    true,
                  )
                }),
                notes,
              ]}
              defaults={{
                ...item,
                ...Object.fromEntries(
                  keys.map((k, i) => [
                    k,
                    item[k] != null ? round(u(unit(i)).display(item[k]), 3) : null,
                  ]),
                ),
              }}
              save={(v) => {
                if (keys.every((k) => v[k] == null)) throw Error('Add at least one measurement.')
                keys.forEach((k, i) => {
                  if (v[k] != null)
                    v[k] =
                      item[k] != null && v[k] === round(u(unit(i)).display(item[k]), 3)
                        ? item[k]
                        : round(u(unit(i)).store(v[k]), 2)
                })
                write(
                  () => (item.id ? patch('body_metrics', item.id, v) : add('body_metrics', v)),
                  true,
                )
                edit(null)
              }}
            />
            {!!item.id && (
              <Btn
                danger
                text="Delete measurement"
                on={() =>
                  ask('Remove measurement?', 'This also updates goals.', () => {
                    write(() => run('DELETE FROM body_metrics WHERE id=?', item.id), true)
                    edit(null)
                  })
                }
              />
            )}
          </>
        )}
      </Sheet>
    </Page>
  )
}
export function Photos() {
  const { rev } = usePage(),
    c = useC(),
    [ids, pick] = useState<number[]>([]),
    [open, show] = useState(false),
    [compare, side] = useState(false)
  const rows = useMemo(() => all('SELECT * FROM progress_photos ORDER BY date DESC,id DESC'), [rev])
  const chosen = ids.map((id) => rows.find((r) => r.id === id)!)
  async function save({ source, ...v }: Row) {
    const camera = source === 'Camera'
    if (camera && !(await Picker.requestCameraPermissionsAsync()).granted)
      throw Error('Enable camera access or use the gallery.')
    const result = await (camera ? Picker.launchCameraAsync : Picker.launchImageLibraryAsync)({
      mediaTypes: ['images'],
      quality: 0.65,
      allowsEditing: true,
    })
    if (result.canceled) return
    const dest = new File(Paths.document, 'progress-' + Date.now() + '.jpg')
    await new File(result.assets[0].uri).copy(dest)
    try {
      write(() => add('progress_photos', { ...v, uri: dest.uri }))
    } catch (e) {
      dest.delete()
      throw e
    }
    show(false)
  }
  return (
    <Page plain back title="Photos" action={<Btn main text="+ Photo" on={() => show(true)} />}>
      <FlatList
        data={rows}
        numColumns={2}
        keyExtractor={(r) => String(r.id)}
        contentContainerStyle={{ padding: 14, paddingBottom: 100, gap: 10 }}
        columnWrapperStyle={{ gap: 10 }}
        ListHeaderComponent={
          <View style={{ gap: 8 }}>
            <T m>Choose any two photos to compare.</T>
            <Btn
              text={'Compare · ' + ids.length + '/2'}
              disabled={ids.length !== 2}
              on={() => side(true)}
            />
            {ids.length === 1 && (
              <Btn
                danger
                text="Delete selected photo"
                on={() =>
                  ask('Delete private photo?', 'The original in your gallery stays there.', () => {
                    const f = new File(chosen[0].uri)
                    if (f.exists) f.delete()
                    write(() => run('DELETE FROM progress_photos WHERE id=?', ids[0]))
                    pick([])
                  })
                }
              />
            )}
          </View>
        }
        ListEmptyComponent={<T m>Add a front, side or back photo to begin.</T>}
        renderItem={({ item: r }) => (
          <Pressable
            style={{ flex: 1, maxWidth: '50%', gap: 5 }}
            onPress={() =>
              pick(ids.includes(r.id) ? ids.filter((i) => i !== r.id) : [...ids.slice(-1), r.id])
            }
          >
            <Image
              accessibilityLabel={r.pose + ' ' + r.date}
              source={{ uri: r.uri }}
              style={{
                width: '100%',
                aspectRatio: 0.78,
                borderRadius: 16,
                borderWidth: ids.includes(r.id) ? 4 : 0,
                borderColor: c.accent,
              }}
            />
            <T b>
              {ids.includes(r.id) ? '✓ ' : ''}
              {r.date}
            </T>
            <T m>
              {r.pose} {r.notes}
            </T>
          </Pressable>
        )}
      />
      <Sheet open={open} close={() => show(false)} title="Add private photo">
        <Form
          fields={[
            choice('source', 'Source', ['Gallery', 'Camera']),
            choice('pose', 'Pose', ['front', 'side', 'back']),
            dayField(),
            notes,
          ]}
          defaults={{ date: date() }}
          submit="Open picker"
          save={save}
        />
      </Sheet>
      <Sheet open={compare} title="Compare" close={() => side(false)}>
        <RowBox>
          {chosen.map((r) => (
            <Flex key={r.id}>
              <Image
                resizeMode="contain"
                source={{ uri: r.uri }}
                style={{ width: '100%', height: 360 }}
              />
              <T b>{r.date}</T>
              <T>{r.pose}</T>
            </Flex>
          ))}
        </RowBox>
      </Sheet>
    </Page>
  )
}
export function GoalCard({
  g,
  detail = false,
  edit,
}: {
  g: Row
  detail?: boolean
  edit?: () => void
}) {
  const u = converter()(g.type === 'custom' ? '' : g.unit),
    m = (n: number) => (g.type === 'custom' ? round(n, 2) + ' ' + g.unit : u.fmt(n, 2))
  const p = progress(g.start_value, g.target_value, g.current_value),
    pts = detail ? goalPoints(g) : [],
    eta = forecast(pts, g.target_value)
  return (
    <Card>
      <Bar label={g.title} max={100} value={p.fraction * 100} unit="%" />
      <T>
        {m(g.current_value)} of {m(g.target_value)} · {m(p.remaining)} left
      </T>
      {detail && (
        <>
          <T m>
            {g.status === 'active'
              ? 'Projection ' + (eta || 'needs a consistent trend')
              : g.status + ' ' + (g.achieved_at || '')}
            {g.deadline ? ' · Due ' + g.deadline : ''}
          </T>
          <Chart
            points={pts.map((p) => ({ ...p, value: u.display(p.value) }))}
            label="Logged values"
            unit={u.label || g.unit}
          />
          {g.type === 'custom' && g.status === 'active' && (
            <Form
              fields={[num('value', 'Current ' + g.unit, 0, 1000000)]}
              submit="Log progress"
              save={(v) =>
                write(() => add('goal_entries', { goal_id: g.id, date: date(), ...v }), true)
              }
            />
          )}
          {edit && <Btn text="Edit goal" on={edit} />}
        </>
      )}
    </Card>
  )
}
const types = ['body_weight', 'exercise_weight', 'exercise_reps', 'distance', 'frequency', 'custom']
export function Goals() {
  usePage()
  const [goal, edit] = useState<Row | null>(null),
    [type, change] = useState('body_weight'),
    [ex, choose] = useState<Row>({})
  const unit = (
      {
        body_weight: 'kg',
        exercise_weight: 'kg',
        exercise_reps: 'reps',
        distance: 'km',
        frequency: 'workouts/week',
        custom: '',
      } as Record<string, string>
    )[type],
    m = converter()(unit)
  const exercise = type.startsWith('exercise'),
    list = all("SELECT * FROM goals ORDER BY status='active' DESC,id DESC")
  const exercises = exercise
    ? all(
        "SELECT * FROM exercises WHERE is_archived=0 AND (tracking_type='weight_reps' OR (tracking_type='reps_only' AND ?='exercise_reps')) ORDER BY name",
        type,
      )
    : []
  const start = goal?.start_value ?? goalNow({ type, exercise_id: ex.id ?? -1, start_value: 0 })
  return (
    <Page
      back
      title="Goals"
      action={
        <Btn
          main
          text="+ Goal"
          on={() => {
            change('body_weight')
            choose({})
            edit({})
          }}
        />
      }
    >
      {!list.length && (
        <Card>
          <T b>What would you like to achieve?</T>
          <T m>Add a goal to track changes automatically.</T>
        </Card>
      )}
      {list.map((g) => (
        <GoalCard
          key={g.id}
          detail
          g={g}
          edit={() => {
            edit(g)
            change(g.type)
            choose(one('SELECT * FROM exercises WHERE id=?', g.exercise_id || -1))
          }}
        />
      ))}
      <Sheet open={!!goal} title="Your target" close={() => edit(null)}>
        {goal && (
          <>
            {!goal.id && (
              <Chips
                items={types}
                value={type}
                set={(t) => {
                  change(t)
                  choose({})
                }}
                wrap
              />
            )}
            {exercise && (
              <>
                <T b>Exercise</T>
                <Chips
                  items={exercises.map((e) => e.name)}
                  value={ex.name}
                  set={(n) => choose(exercises.find((e) => e.name === n)!)}
                />
              </>
            )}
            <T m>
              {type === 'distance'
                ? 'Longest single distance'
                : type === 'frequency'
                  ? 'Sessions in one calendar week'
                  : type === 'custom'
                    ? 'Update this goal manually'
                    : 'Progress follows your log.'}
            </T>
            <Form
              key={type + ex.id}
              fields={[
                field('title', 'Goal title'),
                num('start_value', 'Start · ' + m.label, 0, 1000000),
                num('target_value', 'Target · ' + m.label, 0, 1000000),
                ...(type === 'custom' ? [field('unit', 'Unit')] : []),
                dayField('deadline', 'Deadline', true, true),
              ]}
              defaults={{
                ...goal,
                start_value: round(m.display(start), 2),
                target_value: goal.id ? round(m.display(goal.target_value), 2) : null,
              }}
              save={(v) => {
                if (exercise && !ex.id) throw Error('Select an exercise.')
                if (v.start_value === v.target_value) throw Error('Target and start must differ.')
                if (type !== 'body_weight' && type !== 'custom' && v.target_value < v.start_value)
                  throw Error('Choose a higher target.')
                const data = {
                  ...v,
                  type,
                  unit: unit || v.unit,
                  start_value: m.store(v.start_value),
                  target_value: m.store(v.target_value),
                  exercise_id: exercise ? ex.id : null,
                  current_value: m.store(v.start_value),
                  status: 'active',
                  seen: 0,
                  achieved_at: null,
                }
                write(() => (goal.id ? patch('goals', goal.id, data) : add('goals', data)), true)
                edit(null)
              }}
            />
            {!!goal.id && (
              <Btn
                text="Abandon goal"
                danger
                on={() =>
                  ask(
                    'Abandon goal?',
                    'You can reactivate it by editing.',
                    () => {
                      write(() => patch('goals', goal.id, { status: 'abandoned' }))
                      edit(null)
                    },
                    'Abandon',
                  )
                }
              />
            )}
          </>
        )}
      </Sheet>
    </Page>
  )
}
````

## src/screens/Daily.tsx

````tsx
import { useState } from 'react'

import { parseISO, differenceInYears, format } from 'date-fns'
import { Star } from '../icons'
import {
  Page,
  T,
  Title,
  Btn,
  Card,
  Link,
  RowBox,
  Flex,
  Bar,
  Day,
  Form,
  num,
  field,
  notes,
  choice,
  Chips,
  Sheet,
  Range,
  Chart,
  Donut,
  dayField,
  Input,
  useC,
  usePage,
  ask,
} from '../components/ui'
import {
  all,
  one,
  add,
  run,
  val,
  patch,
  write,
  profile,
  pref,
  converter,
  latestWeight,
  toast,
  type Row,
} from '../db'
import { date, shift, round, energy, sleepHours, since, clock } from '../services/math'
export const meals = ['breakfast', 'lunch', 'dinner', 'snack']
export const nutrients = ['calories', 'protein_g', 'carbs_g', 'fat_g']
export function targets() {
  const p = profile(),
    weight = latestWeight()
  const computed = weight
    ? energy(
        weight,
        p.height_cm,
        differenceInYears(new Date(), parseISO(p.date_of_birth)),
        p.gender,
        p.activity_level,
        p.primary_goal,
      )
    : null
  const kcal = Number(pref('calories')) || computed?.kcal || 2000,
    protein = Number(pref('protein')) || computed?.protein || 100,
    fat = Number(pref('fat')) || Math.round((kcal * 0.3) / 9)
  return {
    computed,
    kcal,
    protein,
    fat,
    carbs: Number(pref('carbs')) || Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4)),
    water: Number(pref('water')) || 3000,
  }
}
export function totals(d: string) {
  return one(
    'SELECT coalesce(sum(calories),0) kcal,coalesce(sum(protein_g),0) protein,coalesce(sum(carbs_g),0) carbs,coalesce(sum(fat_g),0) fat FROM food_entries WHERE date=?',
    d,
  )
}
export const water = (d: string) =>
  Number(val('SELECT sum(amount_ml) FROM water_logs WHERE date=?', d) || 0)
export function Water({ d, full = false }: { d: string; full?: boolean }) {
  const [modal, show] = useState(false),
    u = converter()('ml'),
    litres = converter()('L'),
    target = targets().water,
    logs = full ? all('SELECT * FROM water_logs WHERE date=? ORDER BY id DESC', d) : []
  function log(amount_ml: number) {
    let id = 0
    write(() => {
      id = add('water_logs', { date: d, amount_ml, logged_at: Date.now() })
    })
    toast('Added ' + u.fmt(amount_ml), () =>
      write(() => run('DELETE FROM water_logs WHERE id=?', id)),
    )
  }
  return (
    <Card>
      <Bar
        label="Water"
        value={litres.display(water(d) / 1000)}
        max={litres.display(target / 1000)}
        unit={litres.label}
        digits={2}
      />
      <RowBox>
        {[250, 500].map((n) => (
          <Btn key={n} style={{ flex: 1 }} text={'+' + u.fmt(n)} on={() => log(n)} />
        ))}
        <Btn text="+" label="Custom amount" on={() => show(true)} />
      </RowBox>
      {full &&
        logs.map((r) => (
          <RowBox key={r.id}>
            <T>
              {format(new Date(r.logged_at), 'HH:mm')} · {u.fmt(r.amount_ml)}
            </T>
            <Btn
              text="Remove"
              flat
              danger
              on={() =>
                ask('Remove drink?', 'This changes your daily total.', () =>
                  write(() => run('DELETE FROM water_logs WHERE id=?', r.id)),
                )
              }
            />
          </RowBox>
        ))}
      <Sheet open={modal} close={() => show(false)} title="Add water">
        <Form
          fields={[num('amount', 'Amount · ' + u.label, 0.1, round(u.display(5000)))]}
          save={(v) => {
            log(u.store(v.amount))
            show(false)
          }}
        />
      </Sheet>
    </Card>
  )
}
function foodData(f: Row, q: number) {
  const ratio = q / f.serving_size
  return {
    name: f.name,
    quantity: q,
    serving_unit: f.serving_unit,
    ...Object.fromEntries(nutrients.map((k) => [k, round(f[k] * ratio, 3)])),
  }
}
export function Nutrition() {
  const { go } = usePage(),
    c = useC(),
    [d, day] = useState(date()),
    [tab, show] = useState(''),
    [meal, select] = useState('breakfast'),
    [food, pick] = useState<Row | null>(null),
    [fav, filter] = useState(false),
    [q, search] = useState('')
  const entries = all('SELECT * FROM food_entries WHERE date=? ORDER BY id', d),
    foods = all('SELECT * FROM saved_foods ORDER BY is_favorite DESC,name').filter(
      (f) => (!fav || f.is_favorite) && f.name.toLowerCase().includes(q.toLowerCase()),
    )
  const t = targets(),
    a = totals(d),
    week = Array.from({ length: 7 }, (_, i) => shift(d, i - 6)),
    u = converter()('L')
  const close = () => {
    show('')
    pick(null)
  }
  function log(data: Row, save = false) {
    write(() => {
      add('food_entries', { ...data, date: d, meal_type: meal })
      if (save) {
        const { quantity, ...rest } = data
        add('saved_foods', { ...rest, serving_size: quantity })
      }
    })
    close()
  }
  return (
    <Page back title="Nutrition" action={<Btn text="Targets" on={() => go('Settings')} />}>
      <Day value={d} set={day} />
      <Card>
        <Bar label="Calories" value={a.kcal} max={t.kcal} unit="kcal" />
        <Donut
          items={[
            ['Protein kcal', a.protein * 4],
            ['Carb kcal', a.carbs * 4],
            ['Fat kcal', a.fat * 9],
          ]}
        />
        {(['protein', 'carbs', 'fat'] as const).map((k) => (
          <Bar key={k} label={k} value={a[k]} max={t[k]} unit="g" />
        ))}
      </Card>
      {meals.map((m) => {
        const rows = entries.filter((r) => r.meal_type === m)
        return (
          <Card key={m}>
            <RowBox>
              <Flex>
                <T b size={19}>
                  {m[0].toUpperCase() + m.slice(1)}
                </T>
                <T m>{round(rows.reduce((n, r) => n + r.calories, 0))} kcal</T>
              </Flex>
              <Btn
                text="+ Add"
                on={() => {
                  select(m)
                  show('Manual')
                }}
              />
            </RowBox>
            {rows.map((r) => (
              <Link
                key={r.id}
                title={r.name + ' · ' + round(r.calories) + ' kcal'}
                sub={
                  r.quantity +
                  ' ' +
                  r.serving_unit +
                  ' · P ' +
                  round(r.protein_g) +
                  ' · C ' +
                  round(r.carbs_g) +
                  ' · F ' +
                  round(r.fat_g) +
                  ' g'
                }
                on={() =>
                  ask('Remove ' + r.name + '?', 'Saved foods are kept.', () =>
                    write(() => run('DELETE FROM food_entries WHERE id=?', r.id)),
                  )
                }
              />
            ))}
          </Card>
        )
      })}
      <Water d={d} full />
      <Title>Last 7 days</Title>
      <Card>
        <Chart
          label="Calories"
          points={week.map((date) => ({ date, value: totals(date).kcal }))}
          other={week.map((date) => ({ date, value: t.kcal }))}
          second="Daily target"
        />
        <Chart
          label="Water"
          unit={u.label}
          points={week.map((date) => ({ date, value: u.display(water(date) / 1000) }))}
        />
      </Card>
      <Sheet open={!!tab} title={'Add to ' + meal} close={close}>
        <Chips
          items={['Manual', 'Saved', 'Quick', 'Copy']}
          value={tab}
          set={(s) => {
            pick(null)
            show(s)
          }}
        />
        {tab === 'Manual' && (
          <>
            <T m>Enter nutrition totals for the full quantity below.</T>
            <Form
              fields={[
                field('name', 'Food'),
                num('quantity', 'Quantity', 0.01, 100000),
                field('serving_unit', 'Unit'),
                num('calories', 'Calories · kcal', 0, 50000),
                ...nutrients.slice(1).map((k) => num(k, k.replace('_', ' · '), 0, 5000)),
                choice('save', 'Save for later', ['Yes', 'No']),
              ]}
              defaults={{
                quantity: 1,
                serving_unit: 'serving',
                protein_g: 0,
                carbs_g: 0,
                fat_g: 0,
              }}
              submit="Log food"
              save={({ save, ...v }) => log(v, save === 'Yes')}
            />
          </>
        )}
        {tab === 'Saved' &&
          (food ? (
            <Form
              fields={[num('q', 'Quantity · ' + food.serving_unit, 0.01, 100000)]}
              defaults={{ q: food.serving_size }}
              submit={'Log ' + food.name}
              save={(v) => log(foodData(food, v.q))}
            >
              <Btn flat text="Choose another" on={() => pick(null)} />
            </Form>
          ) : (
            <>
              <Input label="Search saved foods" value={q} set={search} />
              <Btn text="Favorites" main={fav} on={() => filter(!fav)} />
              {!foods.length && <T m>Save a food in Manual or change your filter.</T>}
              {foods.map((f) => (
                <RowBox key={f.id}>
                  <Flex>
                    <Link
                      title={f.name}
                      sub={f.calories + ' kcal per ' + f.serving_size + ' ' + f.serving_unit}
                      on={() => pick(f)}
                    />
                  </Flex>
                  <Btn
                    label="Toggle favorite"
                    icon={<Star color={c.accent} fill={f.is_favorite ? c.accent : 'transparent'} />}
                    on={() =>
                      write(() => patch('saved_foods', f.id, { is_favorite: +!f.is_favorite }))
                    }
                  />
                  <Btn
                    danger
                    text="×"
                    label="Remove saved food"
                    on={() =>
                      ask('Remove saved food?', 'Past meals stay in your log.', () =>
                        write(() => run('DELETE FROM saved_foods WHERE id=?', f.id)),
                      )
                    }
                  />
                </RowBox>
              ))}
            </>
          ))}
        {tab === 'Quick' && (
          <Form
            fields={[num('calories', 'Calories · kcal', 1, 50000)]}
            submit="Log calories"
            save={(v) => log({ ...v, name: 'Quick calories', quantity: 1, serving_unit: 'entry' })}
          />
        )}
        {tab === 'Copy' && (
          <Form
            fields={[dayField(), choice('from', 'Meal', meals)]}
            defaults={{ date: shift(d, -1), from: meal }}
            submit="Copy meal"
            save={(v) => {
              if (v.date >= d) throw Error('Pick an earlier day.')
              const rows = all(
                'SELECT * FROM food_entries WHERE date=? AND meal_type=?',
                v.date,
                v.from,
              )
              if (!rows.length) throw Error('No entries for this meal.')
              write(() =>
                rows.forEach(({ id, ...r }) =>
                  add('food_entries', { ...r, date: d, meal_type: meal }),
                ),
              )
              close()
            }}
          />
        )}
      </Sheet>
    </Page>
  )
}
const feelings = ['energy_level', 'soreness_level', 'mood', 'stress_level']
const faces = ['😞 1', '🙁 2', '😐 3', '🙂 4', '😁 5']
export function Recovery() {
  usePage()
  const [d, day] = useState(date()),
    [tab, show] = useState(''),
    [range, set] = useState('1M')
  const r = one('SELECT * FROM recovery_logs WHERE date=?', d),
    s = one('SELECT * FROM sleep_logs WHERE date=?', d)
  const sleep = all(
      'SELECT s.*,r.energy_level energy FROM sleep_logs s LEFT JOIN recovery_logs r ON r.date=s.date ORDER BY s.date',
    ),
    matched = sleep.filter((a) => a.energy != null),
    hours = (r: Row) => sleepHours(r.sleep_start, r.sleep_end),
    pts = sleep.filter((a) => a.date >= since(range)),
    paired = pts.filter((r) => r.energy != null)
  const long = matched.filter((a) => hours(a) >= 7),
    short = matched.filter((a) => hours(a) < 7),
    avg = (arr: Row[]) => round(arr.reduce((n, a) => n + a.energy, 0) / arr.length)
  const time = (v: number, otherwise: string) => (v ? format(new Date(v), 'HH:mm') : otherwise)
  return (
    <Page back title="Recovery">
      <Day value={d} set={day} />
      <Card>
        <Title action={s.id ? 'Edit' : '+ Log'} on={() => show('Sleep')}>
          Sleep
        </Title>
        {s.id ? (
          <>
            <T b size={28}>
              {clock((s.sleep_end - s.sleep_start) / 1000)} hrs
            </T>
            <T>
              {time(s.sleep_start, '')} – {time(s.sleep_end, '')} · Quality {s.quality}/5
            </T>
            {!!s.notes && <T m>{s.notes}</T>}
          </>
        ) : (
          <T m>Log last night under the day you woke up.</T>
        )}
      </Card>
      <Card>
        <Title action={r.id ? 'Edit' : '+ Log'} on={() => show('Check-in')}>
          Daily check-in
        </Title>
        {r.id ? (
          <>
            {feelings.map((k) => (
              <RowBox key={k}>
                <T>{k.replace('_level', '')}</T>
                <T b>{r[k]}/5</T>
              </RowBox>
            ))}
            {!!r.notes && <T m>{r.notes}</T>}
          </>
        ) : (
          <T m>How are you feeling today?</T>
        )}
      </Card>
      <Range value={range} set={set} />
      <Card>
        <Chart points={pts.map((a) => ({ date: a.date, value: hours(a) }))} label="Sleep hours" />
        <Chart
          points={paired.map((a) => ({ date: a.date, value: hours(a) }))}
          other={paired.map((a) => ({ date: a.date, value: a.energy }))}
          label="Hours before wake-up"
          second="Wake-day energy / 5"
          empty="Add sleep and energy for the same wake date."
        />
      </Card>
      {matched.length >= 14 && long.length >= 3 && short.length >= 3 && (
        <Card>
          <T b>Sleep & energy · {matched.length} paired days</T>
          <T>
            Your average energy was {avg(long)}/5 after at least 7 hours and {avg(short)}/5 after
            shorter nights.
          </T>
        </Card>
      )}
      <Sheet open={!!tab} title={tab} close={() => show('')}>
        {tab === 'Sleep' ? (
          <Form
            fields={[
              { k: 'bed', l: 'Bedtime', time: true },
              { k: 'wake', l: 'Wake time', time: true },
              choice('quality', 'Quality', ['1', '2', '3', '4', '5']),
              notes,
            ]}
            defaults={{
              bed: time(s.sleep_start, '23:00'),
              wake: time(s.sleep_end, '07:00'),
              quality: s.quality || 3,
              notes: s.notes,
            }}
            save={({ bed, wake, quality, notes }) => {
              const sleep_start = parseISO((bed > wake ? shift(d, -1) : d) + 'T' + bed).getTime(),
                sleep_end = parseISO(d + 'T' + wake).getTime()
              if (sleep_start >= sleep_end || sleep_end > Date.now())
                throw Error('Check the times. Wake time must be in the past.')
              const v = { sleep_start, sleep_end, quality: +quality, notes, date: d }
              write(() => (s.id ? patch('sleep_logs', s.id, v) : add('sleep_logs', v)))
              show('')
            }}
          />
        ) : (
          <Form
            fields={[
              ...feelings.map((k) =>
                choice(
                  k,
                  k.replace('_level', '') + ' · 1 low to 5 high',
                  ['soreness_level', 'stress_level'].includes(k)
                    ? faces.map((_, i) => faces[4 - i].split(' ')[0] + ' ' + (i + 1))
                    : faces,
                ),
              ),
              notes,
            ]}
            defaults={{
              notes: r.notes,
              ...Object.fromEntries(
                feelings.map((k) => [
                  k,
                  (['soreness_level', 'stress_level'].includes(k)
                    ? faces[5 - (r[k] || 3)]
                    : faces[(r[k] || 3) - 1]
                  ).split(' ')[0] +
                    ' ' +
                    (r[k] || 3),
                ]),
              ),
            }}
            save={(v) => {
              feelings.forEach((k) => (v[k] = Number(v[k].slice(-1))))
              write(() =>
                r.id ? patch('recovery_logs', r.id, v) : add('recovery_logs', { ...v, date: d }),
              )
              show('')
            }}
          />
        )}
      </Sheet>
    </Page>
  )
}
````

## src/screens/Library.tsx

````tsx
import { useState, useMemo } from 'react'
import { FlatList, View } from 'react-native'
import { Star, SlidersHorizontal } from '../icons'
import {
  Page,
  Card,
  T,
  Title,
  Btn,
  Input,
  RowBox,
  Flex,
  Link,
  Sheet,
  Form,
  choice,
  num,
  field,
  Chips,
  Range,
  Chart,
  ask,
  useC,
  usePage,
} from '../components/ui'
import { one, all, run, write, patch, add, recalc, converter, type Row } from '../db'
import { records, epley, since, clock, type Performance, type Point } from '../services/math'
import { appendSet, pretty } from '../services/training'
export const selection: { pick?: (x: Row) => void } = {}
const categories = ['strength', 'bodyweight', 'cardio', 'flexibility'],
  tracking = ['weight_reps', 'reps_only', 'duration', 'distance_duration']
function Editor({ item, close }: { item?: Row; close: () => void }) {
  return (
    <Form
      fields={[
        field('name', 'Exercise name'),
        choice('category', 'Category', categories),
        field('primary_muscle', 'Primary muscle'),
        field('secondary_muscles', 'Secondary muscles', true),
        field('equipment', 'Equipment'),
        ...(!item ? [choice('tracking_type', 'Track', tracking)] : []),
        { ...field('instructions', 'Instructions'), multi: true },
        num('rest_seconds', 'Rest seconds', 0, 3600, true, true),
      ]}
      defaults={item}
      save={(v) => {
        write(() =>
          item ? patch('exercises', item.id, v) : add('exercises', { ...v, is_custom: 1 }),
        )
        close()
      }}
    />
  )
}
export function Library() {
  const { go, params, back, rev } = usePage(),
    c = useC()
  const [query, search] = useState(''),
    [filter, set] = useState<Row>({}),
    [modal, show] = useState('')
  const data = useMemo(
    () =>
      all(
        'SELECT e.*,a.recent FROM exercises e LEFT JOIN (SELECT x.exercise_id,max(w.started_at) recent FROM workout_exercises x JOIN workouts w ON x.workout_id=w.id WHERE w.ended_at IS NOT NULL GROUP BY exercise_id) a ON a.exercise_id=e.id ORDER BY a.recent DESC,e.is_favorite DESC,e.name',
      ),
    [rev],
  )
  const rows = data.filter(
    (r) =>
      r.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      Object.keys(filter).every((k) => !filter[k] || filter[k] === 'All' || filter[k] === r[k]) &&
      (!r.is_archived || filter.is_archived),
  )
  function choose(r: Row) {
    if (params.picking) {
      selection.pick?.(r)
      selection.pick = undefined
      back()
      return
    }
    if (!params.workout) return go('Exercise', { id: r.id })
    write(() => {
      let xid = params.replace
      if (xid) {
        const old = one('SELECT * FROM workout_exercises WHERE id=?', xid)
        run('DELETE FROM sets WHERE workout_exercise_id=?', xid)
        patch('workout_exercises', xid, { exercise_id: r.id, notes: null, rest_seconds: null })
        recalc(old.exercise_id)
      } else
        xid = add('workout_exercises', {
          exercise_id: r.id,
          workout_id: params.workout,
          order_index: one(
            'SELECT coalesce(max(order_index),-1)+1 pos FROM workout_exercises WHERE workout_id=?',
            params.workout,
          ).pos,
        })
      appendSet(xid)
    }, true)
    back()
  }
  return (
    <Page back plain title="Exercises" action={<Btn text="+ New" on={() => show('new')} />}>
      <View style={{ paddingHorizontal: 16, gap: 10, paddingBottom: 8 }}>
        <RowBox>
          <Flex>
            <Input label="Find an exercise" value={query} set={search} />
          </Flex>
          <Btn
            label="Filters"
            icon={<SlidersHorizontal color={c.accent} />}
            on={() => show('filters')}
          />
        </RowBox>
        <RowBox>
          <Btn
            text="Favorites"
            main={!!filter.is_favorite}
            on={() => set({ ...filter, is_favorite: filter.is_favorite ? 0 : 1 })}
          />
          <T m size={13}>
            {rows.length} · Recent first
          </T>
          <Btn
            text="Reset"
            flat
            on={() => {
              set({})
              search('')
            }}
          />
        </RowBox>
      </View>
      <FlatList
        data={rows}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 90 }}
        keyExtractor={(r) => String(r.id)}
        ListEmptyComponent={<T m>No matches. Reset the filters or create an exercise.</T>}
        renderItem={({ item: r }) => (
          <RowBox style={{ borderBottomColor: c.line, borderBottomWidth: 1 }}>
            <Flex>
              <Link
                title={r.name}
                sub={r.primary_muscle + ' · ' + r.equipment}
                on={() => choose(r)}
                right={<></>}
              />
            </Flex>
            <Btn
              flat
              label={'Favorite ' + r.name}
              icon={<Star color={c.accent} fill={r.is_favorite ? c.accent : 'transparent'} />}
              on={() => write(() => patch('exercises', r.id, { is_favorite: +!r.is_favorite }))}
            />
          </RowBox>
        )}
      />
      <Sheet
        open={!!modal}
        title={modal === 'new' ? 'Custom exercise' : 'Filters'}
        close={() => show('')}
      >
        {modal === 'new' ? (
          <Editor
            close={() => {
              set({})
              search('')
              show('')
            }}
          />
        ) : (
          <>
            {['category', 'primary_muscle', 'equipment'].map((k) => (
              <View key={k} style={{ gap: 6 }}>
                <T b>{k.replace('_', ' ')}</T>
                <Chips
                  items={['All', ...new Set<string>(data.map((r) => r[k]))]}
                  value={filter[k] || 'All'}
                  set={(s) => set({ ...filter, [k]: s })}
                />
              </View>
            ))}
            {!params.picking && !params.workout && (
              <Btn
                main={!!filter.is_archived}
                text="Archived"
                on={() => set({ ...filter, is_archived: +!filter.is_archived })}
              />
            )}
            <Btn main text="Apply filters" on={() => show('')} />
          </>
        )}
      </Sheet>
    </Page>
  )
}
export function Exercise() {
  const { params, go, back, rev } = usePage(),
    id = params.id,
    u = converter(),
    [edit, show] = useState(false),
    [range, set] = useState('3M')
  const e = one('SELECT * FROM exercises WHERE id=?', id),
    sets = useMemo(
      () =>
        all<Performance & Row>(
          'SELECT * FROM performances WHERE ended_at IS NOT NULL AND exercise_id=? ORDER BY started_at,workout_id,completed_at,id',
          id,
        ),
      [id, rev],
    ),
    pr = records(sets)
  const groups = new Map<string, Row[]>(),
    from = since(range)
  for (const s of sets)
    if (s.date >= from) {
      if (!groups.has(s.date)) groups.set(s.date, [])
      groups.get(s.date)!.push(s)
    }
  const strength = e.tracking_type === 'weight_reps',
    dist = e.tracking_type === 'distance_duration'
  const points = (fn: (r: Row) => number): Point[] =>
    [...groups].map(([date, list]) => ({
      date,
      value: Math.max(0, ...list.filter((s) => s.set_type !== 'warmup').map(fn)),
    }))
  return (
    <Page back title="Exercise" plain>
      <FlatList
        data={[...groups].reverse()}
        keyExtractor={(r) => r[0]}
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 100 }}
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            <T size={28} b>
              {e.name}
            </T>
            <T m>
              {[e.primary_muscle, e.secondary_muscles, e.equipment].filter(Boolean).join(' · ')}
            </T>
            <Card>
              <T>{e.instructions}</T>
              {e.is_custom ? (
                <RowBox>
                  <Btn text="Edit" on={() => show(true)} />
                  <Btn
                    text={e.is_archived ? 'Restore' : 'Archive'}
                    on={() =>
                      ask(
                        'Change library visibility?',
                        'Your history is kept.',
                        () => {
                          write(() => patch('exercises', id, { is_archived: +!e.is_archived }))
                          back()
                        },
                        'Confirm',
                      )
                    }
                  />
                </RowBox>
              ) : (
                <Form
                  fields={[
                    num('rest_seconds', 'Rest seconds · blank uses global', 0, 3600, true, true),
                  ]}
                  defaults={e}
                  save={(v) => write(() => patch('exercises', id, v))}
                  submit="Set rest time"
                />
              )}
            </Card>
            <Card>
              <T b>Lifetime records</T>
              {strength && (
                <T>
                  Heaviest {u('kg').fmt(pr.heavy)} · Estimated 1RM {u('kg').fmt(pr.max)} · Session
                  volume {u('kg').fmt(pr.bestVolume)}
                </T>
              )}
              <T>
                {pr.longest ? 'Duration ' + clock(pr.longest) : 'Most reps ' + pr.reps}
                {dist ? ' · ' + u('km').fmt(pr.farthest / 1000) : ''}
              </T>
            </Card>
            <Range value={range} set={set} />
            <Card>
              <Chart
                label={
                  strength
                    ? 'Estimated 1RM'
                    : dist
                      ? 'Distance'
                      : e.tracking_type === 'duration'
                        ? 'Seconds'
                        : 'Reps'
                }
                points={points((s) =>
                  strength
                    ? u('kg').display(epley(s.weight_kg, s.reps))
                    : dist
                      ? u('km').display(s.distance_m / 1000)
                      : s.duration_seconds || s.reps,
                )}
                other={strength ? points((s) => u('kg').display(s.weight_kg)) : undefined}
                second="Max load"
                unit={strength ? u('kg').label : dist ? u('km').label : ''}
              />
            </Card>
            <Title>History</Title>
          </View>
        }
        ListEmptyComponent={<T m>Complete a workout or widen the range to see sets.</T>}
        renderItem={({ item: [d, list] }) => (
          <Card>
            <T b>{d}</T>
            {list.map((s) => (
              <Link
                key={s.id}
                title={pretty(s, u)}
                sub={s.pr_reason || s.set_type}
                on={() => go('Summary', { id: s.workout_id })}
              />
            ))}
          </Card>
        )}
      />
      <Sheet open={edit} close={() => show(false)} title="Edit exercise">
        <Editor item={e} close={() => show(false)} />
      </Sheet>
    </Page>
  )
}
````

## src/screens/Overview.tsx

````tsx
import { useState, useMemo } from 'react'
import { FlatList, View, Pressable } from 'react-native'
import { Settings2, ArrowUpRight, Flame, MoonStar, Trophy } from '../icons'
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, addMonths } from 'date-fns'
import {
  T,
  Page,
  Title,
  Card,
  Btn,
  Link,
  RowBox,
  Flex,
  Ring,
  Bar,
  Input,
  Chart,
  Donut,
  Range,
  Chips,
  usePage,
  useC,
} from '../components/ui'
import { all, one, pref, profile, planned, active, converter, type Row } from '../db'
import { date, shift, week, clock, streak, since } from '../services/math'
import { pretty, start } from '../services/training'
import { Water, totals, targets } from './Daily'
import { GoalCard } from './Body'
import { days } from './Planner'
export function Home() {
  const { go, rev } = usePage(),
    c = useC(),
    p = profile(),
    today = date(),
    plan = planned(),
    w = active(),
    u = converter(),
    from = week(today, pref('week') === 'Sun')
  const stats = one(
    'SELECT count(*) sessions,coalesce(sum(ended_at-started_at),0)/60000 minutes FROM workouts WHERE ended_at IS NOT NULL AND date>=?',
    from,
  )
  const load = one(
    'SELECT coalesce(sum(volume),0) total FROM performances WHERE ended_at IS NOT NULL AND date>=?',
    from,
  )
  const run = useMemo(
    () =>
      streak(
        all('SELECT DISTINCT date FROM workouts WHERE ended_at IS NOT NULL').map((a) => a.date),
        all('SELECT * FROM schedule_history ORDER BY date'),
      ),
    [rev, today],
  )
  const t = targets(),
    a = totals(today),
    weights = all(
      'SELECT weight_kg kg FROM body_metrics WHERE weight_kg IS NOT NULL ORDER BY date DESC,id DESC LIMIT 2',
    )
  const prs = all(
      'SELECT * FROM performances WHERE is_pr=1 AND ended_at IS NOT NULL ORDER BY completed_at DESC LIMIT 3',
    ),
    goals = all("SELECT * FROM goals WHERE status='active'")
  const launch = (id?: number) => go('Session', { id: start(id) })
  return (
    <Page
      kicker={format(new Date(), 'EEEE · d MMMM')}
      title={'Hi, ' + p.name.split(' ')[0]}
      action={<Btn label="Settings" icon={<Settings2 color={c.ink} />} on={() => go('Settings')} />}
    >
      <Card style={{ backgroundColor: '#123D32', padding: 21, borderWidth: 0, gap: 16 }}>
        <RowBox>
          <T size={12} b color="#B5E7CC">
            {w.id ? 'IN PROGRESS' : 'TODAY’S TRAINING'}
          </T>
          <ArrowUpRight size={21} color="#C4F5B5" />
        </RowBox>
        <T size={32} b color="white">
          {w.id ? w.name : plan.name || (plan.id ? 'Rest day' : 'Open training')}
        </T>
        <T color="#D2E9E0">
          {w.id
            ? 'Your sets are saved on this device.'
            : plan.name
              ? 'Your scheduled routine is ready.'
              : plan.id
                ? 'Take a gentle walk or make time for sleep.'
                : 'Choose your own session or set up a weekly plan.'}
        </T>
        <Pressable
          accessibilityRole="button"
          onPress={() => launch(plan.template_id || undefined)}
          style={{
            minHeight: 54,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#CBF5A4',
            borderRadius: 16,
          }}
        >
          <T b color="#163D30">
            {w.id
              ? 'Resume workout in progress'
              : plan.name
                ? 'Start workout'
                : 'Quick start empty workout'}
          </T>
        </Pressable>
      </Card>
      {!w.id && !!plan.name && <Btn text="Quick start empty workout" on={() => launch()} />}
      <Title action="Programs" on={() => go('Programs')}>
        This week
      </Title>
      <Card>
        <RowBox>
          <Ring value={stats.sessions} max={p.weekly_target} />
          <Flex style={{ paddingLeft: 12 }}>
            <T size={20} b>
              {u('kg').fmt(load.total, 0)}
            </T>
            <T m>Training volume</T>
            <T b>{stats.minutes} active minutes</T>
          </Flex>
        </RowBox>
        <RowBox>
          <Flame color={c.other} />
          <Flex>
            <T b>{run.current} day streak</T>
          </Flex>
          <T m>Best · {run.longest}</T>
        </RowBox>
      </Card>
      <Title action="Log food" on={() => go('Nutrition')}>
        Daily fuel
      </Title>
      <Card>
        <Bar label="Calories" value={a.kcal} max={t.kcal} unit="kcal" />
        <Bar label="Protein" value={a.protein} max={t.protein} unit="g" />
      </Card>
      <Water d={today} />
      <Card>
        <Link
          icon={<MoonStar color={c.accent} />}
          title="Sleep & recovery"
          on={() => go('Recovery')}
        />
        <Link
          title={weights.length ? 'Weight · ' + u('kg').fmt(weights[0].kg, 2) : 'Log your weight'}
          sub={
            weights.length === 2
              ? u('kg').fmt(weights[0].kg - weights[1].kg, 2) + ' since previous entry'
              : undefined
          }
          on={() => go('Body')}
        />
        <Link title="Reminders" on={() => go('Reminders')} />
      </Card>
      <Title action="View all" on={() => go('Progress')}>
        Recent records
      </Title>
      <Card>
        {prs.length ? (
          prs.map((s) => (
            <Link
              key={s.id}
              title={s.name}
              icon={<Trophy color={c.other} />}
              sub={pretty(s, u) + ' · ' + s.date}
              on={() => go('Summary', { id: s.workout_id })}
            />
          ))
        ) : (
          <T m>Complete a working set to establish your first record.</T>
        )}
      </Card>
      <Title action="Manage" on={() => go('Goals')}>
        Active goals
      </Title>
      {goals.length ? (
        goals.map((g) => <GoalCard key={g.id} g={g} />)
      ) : (
        <Btn text="Add a goal" on={() => go('Goals')} />
      )}
    </Page>
  )
}
function Calendar({
  rows,
  select,
  sun,
}: {
  rows: Row[]
  select: (v: string) => void
  sun: boolean
}) {
  const c = useC(),
    [month, set] = useState(() => startOfMonth(new Date())),
    [width, size] = useState(0)
  const counts: Record<string, number> = {}
  rows.forEach((r) => (counts[r.date] = (counts[r.date] || 0) + 1))
  const dates = eachDayOfInterval({ start: month, end: endOfMonth(month) }),
    offset = (month.getDay() + (sun ? 0 : 6)) % 7
  const cols = Math.max(1, Math.min(7, Math.floor(width / 48))),
    cell = Math.floor(width / cols)
  return (
    <Card style={{ padding: 10 }}>
      <RowBox>
        <Btn text="‹" label="Previous month" on={() => set(addMonths(month, -1))} />
        <T b>{format(month, 'MMMM yyyy')}</T>
        <Btn
          text="›"
          label="Next month"
          disabled={format(month, 'yyyy-MM') >= date().slice(0, 7)}
          on={() => set(addMonths(month, 1))}
        />
      </RowBox>
      <View
        onLayout={(e) => size(e.nativeEvent.layout.width)}
        style={{ flexDirection: 'row', flexWrap: 'wrap' }}
      >
        {cols === 7 &&
          [...Array(7)].map((_, i) => (
            <View key={i} style={{ width: cell }}>
              <T center m size={12}>
                {days[(i + (sun ? 0 : 1)) % 7]}
              </T>
            </View>
          ))}
        {cols === 7 && offset > 0 && <View style={{ width: cell * offset }} />}
        {width > 0 &&
          dates.map((d) => {
            const key = date(d),
              n = counts[key] || 0
            return (
              <Pressable
                key={key}
                accessibilityLabel={key + ' · ' + n + ' workouts'}
                style={{ width: cell, height: 52, padding: 2 }}
                onPress={() => select(key)}
              >
                <View
                  style={{
                    flex: 1,
                    borderRadius: 10,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: n > 1 ? c.accent : n ? c.soft : c.bg,
                  }}
                >
                  <T b={n > 0} color={n > 1 ? c.on : c.ink}>
                    {d.getDate()}
                  </T>
                  {n > 0 && (
                    <T size={11} color={n > 1 ? c.on : c.accent}>
                      {n}×
                    </T>
                  )}
                </View>
              </Pressable>
            )
          })}
      </View>
      <T m size={13}>
        Tap a date to see sessions. Counts show workouts per day.
      </T>
    </Card>
  )
}
export function Progress() {
  const { go, rev } = usePage(),
    u = converter(),
    sun = pref('week') === 'Sun'
  const [range, set] = useState('3M'),
    [tab, change] = useState('Trends'),
    [q, search] = useState(''),
    [filter, choose] = useState('All exercises'),
    [day, pick] = useState(''),
    from = since(range)
  const rows = useMemo(
    () =>
      all(
        `SELECT w.*,coalesce(sum(p.volume),0) total,group_concat(DISTINCT p.name) moves FROM workouts w LEFT JOIN performances p ON p.workout_id=w.id WHERE w.ended_at IS NOT NULL GROUP BY w.id ORDER BY w.started_at DESC`,
      ),
    [rev],
  )
  const exercises = useMemo(
    () =>
      all(
        'SELECT DISTINCT e.name,e.id FROM exercises e JOIN workout_exercises x ON e.id=x.exercise_id JOIN workouts w ON w.id=x.workout_id WHERE w.ended_at IS NOT NULL ORDER BY e.name',
      ),
    [rev],
  )
  const byPeriod = useMemo(() => {
    const weekly = new Map<string, { count: number; volume: number }>(),
      monthly = new Map<string, number>()
    for (const r of rows.slice().reverse())
      if (r.date >= from) {
        const d = week(r.date, sun),
          m = r.date.slice(0, 7),
          a = weekly.get(d) || { count: 0, volume: 0 }
        a.count++
        a.volume += r.total
        weekly.set(d, a)
        monthly.set(m, (monthly.get(m) || 0) + r.total)
      }
    const first = from === '0001-01-01' ? rows.at(-1)?.date : from
    if (rows.some((r) => r.date >= from) && first) {
      for (let d = week(first, sun); d <= date(); d = shift(d, 7))
        if (!weekly.has(d)) weekly.set(d, { count: 0, volume: 0 })
      for (let d = startOfMonth(parseISO(first)); d <= new Date(); d = addMonths(d, 1)) {
        const key = format(d, 'yyyy-MM')
        if (!monthly.has(key)) monthly.set(key, 0)
      }
    }
    const ordered = [...weekly].sort(([a], [b]) => a.localeCompare(b))
    return {
      counts: ordered.map(([date, a]) => ({ date, value: a.count })),
      weekly: ordered.map(([date, a]) => ({ date, value: u('kg').display(a.volume) })),
      monthly: [...monthly]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([date, n]) => ({ date, value: u('kg').display(n) })),
    }
  }, [rows, from, sun])
  const groups = all(
    "SELECT primary_muscle m,count(*) n FROM performances WHERE date>=? AND set_type!='warmup' AND ended_at IS NOT NULL GROUP BY primary_muscle ORDER BY n DESC",
    shift(date(), -29),
  )
  const records = useMemo(
    () =>
      tab === 'Records'
        ? all(
            'SELECT * FROM performances WHERE is_pr=1 AND ended_at IS NOT NULL AND date>=? ORDER BY date DESC,completed_at DESC',
            from,
          )
        : [],
    [rev, tab, from],
  )
  const data =
    tab === 'Trends'
      ? []
      : tab === 'Records'
        ? records.filter((s) => filter === 'All exercises' || s.name === filter)
        : rows.filter(
            (r) =>
              (day ? r.date === day : r.date >= from) &&
              (r.name + ' ' + r.moves).toLowerCase().includes(q.toLowerCase()) &&
              (filter === 'All exercises' || r.moves?.split(',').includes(filter)),
          )
  function switchTab(s: string) {
    change(s)
    pick('')
    choose('All exercises')
    search('')
  }
  return (
    <Page
      plain
      title="Progress"
      kicker="Training log"
      fixed={
        <View style={{ paddingHorizontal: 16, gap: 6, paddingBottom: 8 }}>
          <Chips items={['Trends', 'History', 'Records']} value={tab} set={switchTab} />
          {day ? (
            <Btn text={day + ' · Clear date'} on={() => pick('')} />
          ) : (
            <Range value={range} set={set} />
          )}
          {tab !== 'Trends' && (
            <Chips
              items={['All exercises', ...exercises.map((e) => e.name)]}
              value={filter}
              set={choose}
            />
          )}
          {tab === 'History' && <Input label="Search workout or exercise" value={q} set={search} />}
        </View>
      }
    >
      <FlatList
        key={tab}
        data={data}
        keyExtractor={(r) => String(r.id)}
        contentContainerStyle={{ padding: 16, paddingBottom: 130, gap: 10 }}
        ListHeaderComponent={
          tab === 'Trends' ? (
            <View style={{ gap: 14 }}>
              <Calendar
                rows={rows}
                sun={sun}
                select={(d) => {
                  const sessions = rows.filter((r) => r.date === d)
                  if (sessions.length === 1) go('Summary', { id: sessions[0].id })
                  else {
                    switchTab('History')
                    pick(d)
                  }
                }}
              />
              <Card>
                <Chart label="Weekly volume" points={byPeriod.weekly} unit={u('kg').label} />
                <Chart label="Monthly volume" points={byPeriod.monthly} unit={u('kg').label} />
                <Chart label="Workouts per week" points={byPeriod.counts} />
              </Card>
              <Card>
                <T b>Working sets · last 30 days</T>
                <Donut items={groups.map((g) => [g.m, g.n])} />
              </Card>
              <Btn text="Strength by exercise · estimated 1RM" main on={() => go('Library')} />
              <Btn text="Goals" on={() => go('Goals')} />
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          tab !== 'Trends' ? (
            <Card>
              <T m>No sessions here. Change the filters or start training.</T>
              <Btn text="Open training" on={() => go('Train')} />
            </Card>
          ) : undefined
        }
        renderItem={({ item: r }) => (
          <Card>
            <Link
              title={r.name}
              sub={
                r.date +
                ' · ' +
                (tab === 'Records'
                  ? pretty(r, u) + ' · ' + r.pr_reason
                  : clock(Math.floor((r.ended_at - r.started_at) / 1000)) +
                    ' · ' +
                    u('kg').fmt(r.total))
              }
              on={() => go('Summary', { id: r.workout_id || r.id })}
            />
          </Card>
        )}
      />
    </Page>
  )
}
````

## src/screens/Planner.tsx

````tsx
import { useState, useRef } from 'react'
import { PanResponder, View, Animated, Alert } from 'react-native'
import { GripVertical } from '../icons'
import {
  Page,
  T,
  Card,
  Btn,
  Input,
  Sheet,
  Form,
  Link,
  RowBox,
  Flex,
  Chips,
  num,
  field,
  usePage,
  useC,
  ask,
} from '../components/ui'
import { one, all, add, patch, run, write, converter, toast, trackPlan, type Row } from '../db'
import { date, round } from '../services/math'
import { selection } from './Library'
import { syncReminders } from '../services/alerts'
export const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export function removeTemplate(id: number) {
  ask('Delete template?', 'Any linked program days will become rest days.', () => {
    write(() => {
      run('DELETE FROM workout_templates WHERE id=?', id)
      trackPlan()
    })
    void syncReminders()
  })
}
export function duplicate(t: Row) {
  write(() => {
    const template_id = add('workout_templates', { name: t.name + ' copy', notes: t.notes })
    for (const { id, ...v } of all('SELECT * FROM template_exercises WHERE template_id=?', t.id))
      add('template_exercises', { ...v, template_id })
  })
  toast('Template copied')
}
function Handle({ move }: { move: (delta: number) => void }) {
  const c = useC(),
    y = useRef(new Animated.Value(0)).current
  const pan = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => y.setValue(g.dy),
    onPanResponderRelease: (_, g) => {
      y.setValue(0)
      move(Math.round(g.dy / 85))
    },
    onPanResponderTerminate: () => y.setValue(0),
  })
  return (
    <Animated.View
      accessible
      accessibilityLabel="Drag to reorder"
      {...pan.panHandlers}
      style={{
        width: 48,
        height: 54,
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ translateY: y }],
      }}
    >
      <GripVertical color={c.muted} />
    </Animated.View>
  )
}
export function Template() {
  const { params, go, back } = usePage(),
    id = params.id || 0,
    u = converter(),
    t = one('SELECT * FROM workout_templates WHERE id=?', id)
  const [name, setName] = useState<string>(t.name || ''),
    [memo, note] = useState<string>(t.notes || ''),
    [index, edit] = useState(-1)
  const [list, set] = useState<Row[]>(() =>
    all(
      'SELECT x.*,e.name,e.tracking_type FROM template_exercises x JOIN exercises e ON e.id=x.exercise_id WHERE template_id=? ORDER BY order_index',
      id,
    ),
  )
  const r = list[index],
    weighted = r?.tracking_type === 'weight_reps',
    timed = ['duration', 'distance_duration'].includes(r?.tracking_type)
  function move(i: number, delta: number) {
    const a = list.slice()
    a.splice(Math.max(0, i + delta), 0, ...a.splice(i, 1))
    set(a)
    edit(-1)
  }
  function save() {
    if (!name.trim() || !list.length) return Alert.alert('Add a name and at least one exercise.')
    write(() => {
      const data = { name: name.trim(), notes: memo },
        tid = id || add('workout_templates', data)
      if (id) {
        patch('workout_templates', id, data)
        run('DELETE FROM template_exercises WHERE template_id=?', id)
      }
      list.forEach(({ name, id, tracking_type, ...v }, i) =>
        add('template_exercises', { ...v, order_index: i, template_id: tid }),
      )
    })
    back()
  }
  return (
    <Page back title="Template" action={<Btn main text="Save" on={save} />}>
      <Input label="Routine name" value={name} set={setName} />
      <Input label="Notes" value={memo} set={note} />
      <T m>Drag a handle to reorder. Tap an exercise to change its targets.</T>
      {list.map((x, i) => (
        <Card key={i} style={{ padding: 8 }}>
          <RowBox>
            <Handle move={(d) => move(i, d)} />
            <Flex>
              <Link
                title={x.name}
                sub={
                  x.default_sets +
                  ' sets · ' +
                  (x.seconds ? x.seconds + ' sec' : (x.default_reps || 'Open') + ' reps') +
                  (x.default_weight_kg ? ' · ' + u('kg').fmt(x.default_weight_kg) : '')
                }
                on={() => edit(i)}
              />
            </Flex>
          </RowBox>
        </Card>
      ))}
      <Btn
        text="+ Add exercise"
        on={() => {
          selection.pick = (e) =>
            set((old) => [
              ...old,
              {
                exercise_id: e.id,
                name: e.name,
                tracking_type: e.tracking_type,
                default_sets: 3,
                default_reps: e.tracking_type.endsWith('reps') ? 8 : null,
                seconds: e.tracking_type.includes('duration') ? 30 : null,
                rest_seconds: e.rest_seconds,
              },
            ])
          go('Library', { picking: true })
        }}
      />
      <Sheet open={!!r} title={r?.name || ''} close={() => edit(-1)}>
        {r && (
          <>
            <Form
              fields={[
                num('default_sets', 'Sets', 1, 100, false, true),
                timed
                  ? num('seconds', 'Seconds', 1, 86400, true, true)
                  : num('default_reps', 'Reps', 1, 999, true, true),
                ...(weighted
                  ? [num('load', 'Load · ' + u('kg').label, 0, u('kg').display(2000), true)]
                  : []),
                ...(r.tracking_type === 'distance_duration'
                  ? [num('distance', 'Distance · ' + u('km').label, 0, 1000, true)]
                  : []),
                num('rest_seconds', 'Rest seconds', 0, 3600, true, true),
              ]}
              defaults={{
                ...r,
                load:
                  r.default_weight_kg != null
                    ? round(u('kg').display(r.default_weight_kg), 2)
                    : null,
                distance: r.metres ? round(u('km').display(r.metres / 1000), 3) : null,
              }}
              save={({ load, distance, ...v }) => {
                set(
                  list.map((x, i) =>
                    i === index
                      ? {
                          ...x,
                          ...v,
                          metres: distance ? u('km').store(distance) * 1000 : null,
                          default_weight_kg: load != null ? u('kg').store(load) : null,
                        }
                      : x,
                  ),
                )
                edit(-1)
              }}
            />
            <RowBox>
              <Btn text="Up" on={() => move(index, -1)} />
              <Btn text="Down" on={() => move(index, 1)} />
              <Btn
                danger
                text="Remove"
                on={() => {
                  set(list.filter((_, i) => i !== index))
                  edit(-1)
                }}
              />
            </RowBox>
          </>
        )}
      </Sheet>
    </Page>
  )
}
export function Programs() {
  const { go } = usePage(),
    [p, open] = useState<Row | null>(null),
    [map, set] = useState<Record<number, number>>({})
  const choices = all('SELECT * FROM workout_templates ORDER BY name'),
    plans = all('SELECT * FROM programs ORDER BY is_active DESC,id')
  function activate(id: number) {
    run('UPDATE programs SET is_active=0')
    if (id) patch('programs', id, { is_active: 1, starts: date() })
    trackPlan()
  }
  return (
    <Page
      back
      title="Programs"
      action={
        <Btn
          text="+ New"
          on={() => {
            open({ weeks: 4 })
            set({})
          }}
        />
      }
    >
      <T m>
        Choose a repeating week. Activate a plan to show it on Home and use planned rest days for
        your streak.
      </T>
      {!plans.length && <T>Create your first program with New.</T>}
      {plans.map((a) => {
        const schedule = all(
          'SELECT d.*,t.name FROM program_days d LEFT JOIN workout_templates t ON t.id=d.template_id WHERE program_id=? ORDER BY (day_of_week+6)%7',
          a.id,
        )
        return (
          <Card key={a.id}>
            <T b size={19}>
              {a.is_active ? '✓ ' : ''}
              {a.name}
            </T>
            <T m>
              {a.weeks} weeks per block · {a.description}
            </T>
            {schedule.map((s) => (
              <RowBox key={s.id}>
                <T m>{days[s.day_of_week]}</T>
                <T b>{s.name || 'Rest day'}</T>
              </RowBox>
            ))}
            <RowBox>
              <Btn
                text={a.is_active ? 'Pause' : 'Activate'}
                main={!a.is_active}
                on={() => {
                  write(() => activate(a.is_active ? 0 : a.id))
                  void syncReminders()
                }}
              />
              <Btn
                text="Edit"
                on={() => {
                  set(Object.fromEntries(schedule.map((s) => [s.day_of_week, s.template_id || 0])))
                  open(a)
                }}
              />
              <Btn
                flat
                danger
                text="Delete"
                on={() =>
                  ask('Delete plan?', 'Your workout logs will stay.', () => {
                    write(() => {
                      run('DELETE FROM programs WHERE id=?', a.id)
                      trackPlan()
                    })
                    void syncReminders()
                  })
                }
              />
            </RowBox>
          </Card>
        )
      })}
      <Btn text="Create a template" on={() => go('Template')} />
      <Sheet open={!!p} title="Weekly plan" close={() => open(null)}>
        {p && (
          <Form
            fields={[
              field('name', 'Name'),
              field('description', 'Description', true),
              num('weeks', 'Block length in weeks', 1, 104, false, true),
            ]}
            defaults={p}
            save={(v) => {
              if (!Object.values(map).some(Boolean))
                throw Error('Choose at least one training day.')
              write(() => {
                const id = p.id || add('programs', v)
                if (p.id) {
                  patch('programs', id, v)
                  run('DELETE FROM program_days WHERE program_id=?', id)
                }
                days.forEach((_, i) =>
                  add('program_days', {
                    program_id: id,
                    day_of_week: i,
                    template_id: map[i] || null,
                  }),
                )
                if (p.is_active) trackPlan()
              })
              open(null)
              void syncReminders()
            }}
          >
            {[1, 2, 3, 4, 5, 6, 0].map((i) => (
              <View key={i}>
                <T b>{days[i]}</T>
                <Chips
                  items={['Rest', ...choices.map((t) => t.id + ' · ' + t.name)]}
                  value={
                    map[i] ? map[i] + ' · ' + choices.find((t) => t.id === map[i])?.name : 'Rest'
                  }
                  set={(s) => set({ ...map, [i]: parseInt(s) || 0 })}
                />
              </View>
            ))}
          </Form>
        )}
      </Sheet>
    </Page>
  )
}
````

## src/screens/Settings.tsx

````tsx
import { useState, useEffect } from 'react'
import { View } from 'react-native'
import * as Auth from 'expo-local-authentication'
import {
  Page,
  Title,
  T,
  Card,
  Link,
  Btn,
  Form,
  Sheet,
  Chips,
  RowBox,
  choice,
  num,
  field,
  dayField,
  usePage,
  ask,
} from '../components/ui'
import {
  all,
  add,
  patch,
  run,
  write,
  profile,
  pref,
  setPref,
  converter,
  toast,
  fail,
  type Row,
} from '../db'
import { date, measure, round } from '../services/math'
import { permission, syncReminders } from '../services/alerts'
import { exportData, importData, wipe } from '../services/backup'
import { targets } from './Daily'
import { days } from './Planner'
const goalFields = [
  choice('primary_goal', 'Primary goal', [
    'Build muscle',
    'Lose fat',
    'Improve endurance',
    'Stay active',
  ]),
  num('weekly_target', 'Weekly workouts', 1, 7, false, true),
]
function ProfileForm({ p = {}, save }: { p?: Row; save: (v: Row) => void }) {
  const [draft, update] = useState<Row>({}),
    [system, select] = useState(p.unit_system || 'metric'),
    m = measure('cm', system === 'imperial')
  return (
    <>
      <T b>Display units</T>
      <Chips value={system} items={['metric', 'imperial']} set={select} />
      <Form
        fields={[
          field('name', 'Name'),
          dayField('date_of_birth', 'Date of birth'),
          choice('gender', 'Gender · optional', ['Unspecified', 'Male', 'Female']),
          num('height', 'Height · ' + m.label, round(m.display(60), 1), round(m.display(260), 1)),
        ]}
        defaults={{ ...p, ...draft, height: p.height_cm ? round(m.display(p.height_cm), 2) : null }}
        watchChange={(k, v) => {
          if (k !== 'height') update((old) => ({ ...old, [k]: v }))
        }}
        submit={p.id ? 'Save profile' : 'Continue'}
        key={system}
        save={({ height, ...v }) => {
          if (v.date_of_birth >= date()) throw Error('Enter a date of birth before today.')
          save({ ...v, height_cm: round(m.store(height), 2), unit_system: system })
        }}
      />
    </>
  )
}
export function Onboarding() {
  const [step, next] = useState(1),
    [data, set] = useState<Row>({ primary_goal: 'Stay active', weekly_target: 3 })
  const w = measure('kg', data.unit_system === 'imperial')
  function done() {
    const { weight, target, ...p } = data
    write(() => {
      add('user_profile', { id: 1, ...p })
      if (weight) add('body_metrics', { date: date(), weight_kg: weight })
      if (weight && target && weight !== target)
        add('goals', {
          type: 'body_weight',
          title: 'Goal weight',
          unit: 'kg',
          target_value: target,
          start_value: weight,
          current_value: weight,
        })
    }, true)
  }
  return (
    <Page title="FitTrack" kicker={'Welcome  /  ' + step + ' of 4'}>
      <Card>
        <T size={27} b>
          {
            [
              '',
              'Let’s set up your log',
              'Where are you starting?',
              'What’s your focus?',
              'A little reminder',
            ][step]
          }
        </T>
        {step === 1 && (
          <>
            <T m>Your log is private and stored on this device.</T>
            <ProfileForm
              save={(v) => {
                set({ ...data, ...v })
                next(2)
              }}
            />
          </>
        )}
        {step === 2 && (
          <Form
            fields={[
              num(
                'weight',
                'Current weight · ' + w.label,
                round(w.display(20), 2),
                round(w.display(400), 2),
              ),
              num(
                'target',
                'Goal weight · ' + w.label,
                round(w.display(20), 2),
                round(w.display(400), 2),
                true,
              ),
            ]}
            submit="Continue"
            save={(v) => {
              set({
                ...data,
                weight: round(w.store(v.weight), 2),
                target: v.target ? round(w.store(v.target), 2) : null,
              })
              next(3)
            }}
          />
        )}
        {step === 3 && (
          <Form
            fields={goalFields}
            defaults={data}
            submit="Continue"
            save={(v) => {
              set({ ...data, ...v })
              next(4)
            }}
          />
        )}
        {step === 4 && (
          <>
            <T>
              Allow local alerts for rest timers and the reminders you choose. No account is needed.
            </T>
            <Btn
              main
              text="Enable notifications"
              on={async () => {
                await permission()
                done()
              }}
            />
            <Btn text="Maybe later" on={done} />
          </>
        )}
        {(step === 2 || step === 3) && <Btn text="Skip" flat on={() => next(step + 1)} />}
      </Card>
    </Page>
  )
}
export function Settings() {
  const { go } = usePage(),
    [open, show] = useState(''),
    p = profile(),
    t = targets(),
    u = converter()('ml'),
    b = t.computed,
    lock = pref('lock') === '1',
    close = () => show('')
  const levels = [
    '1.2 · Sedentary',
    '1.375 · Light',
    '1.55 · Moderate',
    '1.725 · Very active',
    '1.9 · Extra active',
  ]
  function savePrefs(data: Row) {
    write(() => Object.entries(data).forEach(([k, v]) => setPref(k, v ?? '')), true)
    close()
    toast('Preferences saved')
  }
  return (
    <Page back title="Settings">
      <Card>
        <Link
          title={p.name}
          sub={p.unit_system + ' · ' + p.primary_goal}
          on={() => show('Profile')}
        />
        <Link
          title="Training & appearance"
          sub={p.theme + ' · ' + pref('rest', '90') + ' s rest'}
          on={() => show('Preferences')}
        />
        <Link
          title="Nutrition & water targets"
          sub={t.kcal + ' kcal · ' + t.protein + ' g protein'}
          on={() => show('Targets')}
        />
        <Link title="Reminders" on={() => go('Reminders')} />
      </Card>
      <Title>Privacy & data</Title>
      <Card>
        <Btn
          text={lock ? 'Disable app lock' : 'Enable biometric app lock'}
          on={async () => {
            if (!lock && !(await Auth.isEnrolledAsync()))
              throw Error('Set up fingerprint or face authentication on your device first.')
            if (
              (await Auth.authenticateAsync({ promptMessage: 'Confirm app lock change' })).success
            )
              savePrefs({ lock: lock ? 0 : 1 })
          }}
        />
        <T m>
          Exports contain private, unencrypted data. JSON includes photos. Share only with a
          destination you trust.
        </T>
        <Btn text="Export JSON backup" on={() => exportData('json')} />
        <Btn text="Share workouts CSV" on={() => exportData('csv')} />
        <Btn text="Restore JSON backup" on={importData} />
        <Btn
          text="Delete all data"
          danger
          flat
          on={() =>
            ask(
              'Erase your log?',
              'This includes all photos and preferences.',
              () =>
                ask(
                  'Permanently delete everything?',
                  'This cannot be undone.',
                  wipe,
                  'Erase everything',
                ),
              'Continue',
            )
          }
        />
      </Card>
      <Btn flat text="About FitTrack" on={() => show('About')} />
      <Sheet title={open} open={!!open} close={close}>
        {open === 'Profile' && (
          <ProfileForm
            p={p}
            save={(v) => {
              write(() => patch('user_profile', 1, v))
              close()
            }}
          />
        )}
        {open === 'Preferences' && (
          <Form
            fields={[
              choice('theme', 'Theme', ['system', 'light', 'dark']),
              ...goalFields,
              num('rest', 'Default rest seconds', 0, 3600, false, true),
              choice('rpe', 'Show set RPE', ['On', 'Off']),
              choice('week', 'Week starts', ['Mon', 'Sun']),
            ]}
            defaults={{
              ...p,
              rest: pref('rest', '90'),
              rpe: pref('rpe') === '1' ? 'On' : 'Off',
              week: pref('week', 'Mon'),
            }}
            save={({ theme, weekly_target, primary_goal, rpe, rest, week }) => {
              write(() => {
                patch('user_profile', 1, { theme, weekly_target, primary_goal })
                setPref('week', week)
                setPref('rest', rest)
                setPref('rpe', +(rpe === 'On'))
              }, true)
              close()
            }}
          />
        )}
        {open === 'Targets' && (
          <>
            <T b>Automatic estimate</T>
            <T>
              {b
                ? 'Mifflin–St Jeor · BMR ' +
                  round(b.bmr) +
                  ' × ' +
                  p.activity_level +
                  ' = ' +
                  round(b.tdee) +
                  ' kcal. Goal adjustment ' +
                  b.adjust +
                  ' → ' +
                  b.kcal +
                  ' kcal. Protein ' +
                  b.protein +
                  ' g (1.8 g/kg).'
                : 'Log your weight to calculate targets. Until then defaults are 2,000 kcal and 100 g protein.'}
            </T>
            {p.gender === 'Unspecified' && (
              <T m>
                Without a sex selection, the estimate uses the midpoint of both formula constants.
              </T>
            )}
            <T m>
              Leave overrides empty to recalculate from your profile. These estimates are for
              general adult fitness.
            </T>
            <Form
              fields={[
                choice('activity', 'Activity multiplier', levels),
                ...['calories', 'protein', 'carbs', 'fat'].map((k) =>
                  num(k, k + ' override · ' + (k === 'calories' ? 'kcal' : 'g'), 1, 20000, true),
                ),
                num('water', 'Daily water · ' + u.label, 1, round(u.display(20000))),
              ]}
              defaults={{
                activity: levels.find((l) => parseFloat(l) === p.activity_level),
                calories: pref('calories'),
                protein: pref('protein'),
                carbs: pref('carbs'),
                fat: pref('fat'),
                water: round(u.display(t.water), 2),
              }}
              save={({ activity, water, ...v }) => {
                write(() => {
                  patch('user_profile', 1, { activity_level: parseFloat(activity) })
                  setPref('water', round(u.store(water)))
                  Object.entries(v).forEach(([k, n]) => setPref(k, n ?? ''))
                })
                close()
              }}
            />
          </>
        )}
        {open === 'About' && (
          <>
            <T b size={24}>
              FitTrack 1.0.0
            </T>
            <T>
              Your data stays in the app’s local database and photo folder. FitTrack has no
              accounts, tracking, backend or cloud sync. Sharing and system device backups are under
              your control. App lock hides the interface and does not encrypt the database.
            </T>
          </>
        )}
      </Sheet>
    </Page>
  )
}
export function Reminders() {
  const { rev } = usePage(),
    [edit, show] = useState<Row | null>(null),
    [type, set] = useState('workout'),
    [selected, pick] = useState<number[]>([]),
    [allowed, allow] = useState(false)
  useEffect(() => {
    permission(false).then(allow).catch(fail)
  }, [rev])
  const rows = all('SELECT * FROM reminders ORDER BY id DESC')
  function open(r: Row) {
    set(r.type)
    pick(r.days_of_week?.split(',').filter(Boolean).map(Number) || [1])
    show(r)
  }
  async function toggle(r: Row) {
    if (!r.is_enabled && !(await permission())) return
    write(() => patch('reminders', r.id, { is_enabled: +!r.is_enabled }))
    await syncReminders()
  }
  return (
    <Page
      back
      title="Reminders"
      action={
        <Btn
          main
          text="+ Add"
          on={() => open({ type: 'workout', time: '08:00', end_time: '20:00', interval_hours: 2 })}
        />
      }
    >
      {!allowed && (
        <Card>
          <T>Local alerts are off. Your saved reminders will stay here.</T>
          <Btn
            text="Enable notifications"
            on={async () => {
              allow(await permission())
              await syncReminders()
            }}
          />
        </Card>
      )}
      {!rows.length && <T m>Use Add to schedule a workout, drink, weigh-in or custom reminder.</T>}
      {rows.map((r) => (
        <Card key={r.id}>
          <Link
            title={r.title}
            sub={
              r.time +
              ' · ' +
              (r.type === 'water'
                ? 'every ' + r.interval_hours + 'h until ' + r.end_time
                : r.type === 'workout'
                  ? 'active program'
                  : r.days_of_week
                      .split(',')
                      .map((n: string) => days[+n])
                      .join(' '))
            }
            on={() => open(r)}
          />
          <RowBox>
            <Btn text={r.is_enabled ? 'On' : 'Off'} main={!!r.is_enabled} on={() => toggle(r)} />
            <Btn
              danger
              flat
              text="Delete"
              on={() =>
                ask('Delete reminder?', 'Future alerts will be cancelled.', () => {
                  write(() => run('DELETE FROM reminders WHERE id=?', r.id))
                  void syncReminders()
                })
              }
            />
          </RowBox>
        </Card>
      ))}
      <Sheet open={!!edit} close={() => show(null)} title="Reminder">
        {edit && (
          <>
            <Chips
              value={type}
              items={['workout', 'water', 'weigh_in', 'custom']}
              set={(s) => {
                set(s)
                pick([1])
              }}
            />
            {type === 'workout' ? (
              <T m>Follows your active program. Activate a plan to receive these alerts.</T>
            ) : (
              type !== 'water' && (
                <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                  {days.map((d, i) => (
                    <Btn
                      key={d}
                      text={d}
                      main={selected.includes(i)}
                      on={() =>
                        pick(
                          type === 'weigh_in'
                            ? [i]
                            : selected.includes(i)
                              ? selected.filter((n) => i !== n)
                              : [...selected, i],
                        )
                      }
                    />
                  ))}
                </View>
              )
            )}
            <Form
              key={type}
              fields={[
                field('title', 'Title'),
                { k: 'time', l: 'Time', time: true },
                ...(type === 'water'
                  ? [
                      { k: 'end_time', l: 'End time', time: true },
                      num('interval_hours', 'Every N hours', 1, 23, false, true),
                    ]
                  : []),
              ]}
              defaults={{
                ...edit,
                title:
                  edit.title ||
                  (
                    {
                      water: 'Time for a drink',
                      workout: 'Ready to move?',
                      weigh_in: 'Weekly weigh-in',
                      custom: 'A moment for you',
                    } as Row
                  )[type],
                end_time: edit.end_time || '20:00',
                interval_hours: edit.interval_hours || 2,
              }}
              save={async (v) => {
                if (type === 'water' && v.time > v.end_time)
                  throw Error('End time must follow the start.')
                if (!['water', 'workout'].includes(type) && !selected.length)
                  throw Error('Choose a day.')
                const data = {
                  ...v,
                  type,
                  days_of_week: selected.join(','),
                  is_enabled: +(await permission()),
                }
                write(() => (edit.id ? patch('reminders', edit.id, data) : add('reminders', data)))
                show(null)
                await syncReminders()
              }}
            />
          </>
        )}
      </Sheet>
    </Page>
  )
}
````

## src/screens/Training.tsx

````tsx
import { useState } from 'react'
import { Alert, FlatList, View, Share } from 'react-native'
import { useKeepAwake } from 'expo-keep-awake'
import * as Haptics from 'expo-haptics'
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable'
import { Dumbbell, Ellipsis, Plus, BookOpen, CalendarDays } from '../icons'
import {
  Page,
  Title,
  Card,
  T,
  RowBox,
  Flex,
  Link,
  Btn,
  Sheet,
  Form,
  Input,
  notes,
  num,
  choice,
  useC,
  usePage,
  ask,
} from '../components/ui'
import {
  all,
  one,
  run,
  patch,
  add,
  val,
  write,
  active,
  converter,
  profile,
  pref,
  toast,
  store,
  recalc,
  type Row,
} from '../db'
import {
  members,
  start,
  appendSet,
  setsFor,
  pretty,
  finish,
  eraseWorkout,
  fieldsFor,
} from '../services/training'
import { rest } from '../services/alerts'
import { clock } from '../services/math'
import { Timer, RestTimer } from '../components/RestTimer'
import { SetRow, labels, checkSet } from '../components/SetRow'
import { removeTemplate, duplicate } from './Planner'
export function Train() {
  const { go } = usePage(),
    c = useC(),
    w = active(),
    last = one('SELECT * FROM workouts WHERE ended_at IS NOT NULL ORDER BY started_at DESC LIMIT 1')
  const templates = all(
    'SELECT t.*,count(x.id) total FROM workout_templates t LEFT JOIN template_exercises x ON t.id=x.template_id GROUP BY t.id ORDER BY t.id DESC',
  )
  const launch = (template?: number, repeat?: number) =>
    go('Session', { id: start(template, repeat) })
  const [pick, show] = useState(false),
    [menu, select] = useState<Row>({})
  return (
    <Page title="Train" kicker="FitTrack" plain>
      <FlatList
        contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 120 }}
        data={templates}
        keyExtractor={(t) => String(t.id)}
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            {w.id ? (
              <Btn text="Resume workout in progress" main on={() => launch()} />
            ) : (
              <>
                <Btn
                  text="Start empty workout"
                  icon={<Plus color={c.on} />}
                  main
                  on={() => launch()}
                />
                <Btn text="Start from template" on={() => show(true)} />
                <Btn
                  text="Repeat last workout"
                  disabled={!last.id}
                  on={() => launch(undefined, last.id)}
                />
              </>
            )}
            <Card>
              <Link
                icon={<BookOpen color={c.accent} />}
                title="Exercise library"
                sub="Browse, save or create movements"
                on={() => go('Library')}
              />
              <Link
                icon={<CalendarDays color={c.accent} />}
                title="Programs"
                sub="Plan your training week"
                on={() => go('Programs')}
              />
            </Card>
            <Title action="+ New" on={() => go('Template')}>
              Templates
            </Title>
          </View>
        }
        ListEmptyComponent={<T m>Create a routine with the New button.</T>}
        renderItem={({ item: t }) => (
          <Swipeable
            renderRightActions={() => (
              <RowBox>
                <Btn text="Edit" on={() => go('Template', { id: t.id })} />
                <Btn text="Delete" danger on={() => removeTemplate(t.id)} />
              </RowBox>
            )}
          >
            <Card style={{ paddingVertical: 6 }}>
              <RowBox>
                <Flex>
                  <Link
                    title={t.name}
                    sub={t.total + ' exercises'}
                    on={() => go('Template', { id: t.id })}
                    right={<></>}
                  />
                </Flex>
                <Btn
                  flat
                  icon={<Ellipsis color={c.ink} />}
                  label="Template options"
                  on={() => select(t)}
                />
                <Btn text="Start" disabled={!!w.id || !t.total} on={() => launch(t.id)} />
              </RowBox>
            </Card>
          </Swipeable>
        )}
      />
      <Sheet open={pick} close={() => show(false)} title="Start from template">
        {!templates.length && <T>Create a template first.</T>}
        {templates.map((t) => (
          <Btn
            key={t.id}
            text={t.name}
            disabled={!t.total}
            on={() => {
              show(false)
              launch(t.id)
            }}
          />
        ))}
      </Sheet>
      <Sheet open={!!menu.id} close={() => select({})} title={menu.name}>
        <Btn
          text="Edit"
          on={() => {
            select({})
            go('Template', { id: menu.id })
          }}
        />
        <Btn
          text="Duplicate"
          on={() => {
            duplicate(menu)
            select({})
          }}
        />
        <Btn
          text="Delete"
          danger
          on={() => {
            select({})
            removeTemplate(menu.id)
          }}
        />
      </Sheet>
    </Page>
  )
}
function ExerciseBlock({
  x,
  list,
  past,
  open,
}: {
  x: Row
  list: Row[]
  past: boolean
  open: (m: Row) => void
}) {
  const c = useC(),
    sets = setsFor(x.id),
    imperial = profile().unit_system === 'imperial',
    rpe = pref('rpe') === '1'
  const prev = all(
    `SELECT * FROM sets WHERE is_completed=1 AND workout_exercise_id=(SELECT a.id FROM workout_exercises a JOIN workouts w ON w.id=a.workout_id WHERE a.exercise_id=? AND w.ended_at IS NOT NULL AND w.started_at < (SELECT started_at FROM workouts WHERE id=?) ORDER BY w.started_at DESC LIMIT 1)`,
    x.exercise_id,
    x.workout_id,
  )
  const update = (s: Row, data: Row, done = false) => {
    const completed = done
      ? !s.is_completed
      : !!s.is_completed && !checkSet({ ...s, ...data }, x.tracking_type)
    write(
      () => {
        patch('sets', s.id, {
          ...data,
          is_completed: +completed,
          completed_at: completed ? s.completed_at || Date.now() : null,
          is_pr: 0,
          pr_reason: null,
        })
        if (s.is_completed || completed) recalc(x.exercise_id)
      },
      past && !!(s.is_completed || completed),
    )
    if (completed && done) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {})
      if (!past) rest(x.rest_seconds ?? x.rest ?? +pref('rest', '90'))
      const pr = val('SELECT pr_reason FROM sets WHERE id=?', s.id)
      if (pr) toast('Personal record · ' + pr)
    }
  }
  function remove(s: Row) {
    const renumber = () =>
      setsFor(x.id).forEach((v, i) => patch('sets', v.id, { set_number: i + 1 }))
    write(() => {
      run('DELETE FROM sets WHERE id=?', s.id)
      renumber()
      recalc(x.exercise_id)
    }, past)
    toast('Set removed', () => {
      if (!val('SELECT id FROM workout_exercises WHERE id=?', x.id)) return
      write(() => {
        run(
          'UPDATE sets SET set_number=set_number+1 WHERE workout_exercise_id=? AND set_number>=?',
          x.id,
          s.set_number,
        )
        add('sets', s)
        renumber()
        recalc(x.exercise_id)
      }, past)
    })
  }
  return (
    <Card
      style={{
        paddingHorizontal: 8,
        borderLeftWidth: x.group_key ? 4 : 0,
        borderLeftColor: c.accent,
      }}
    >
      <RowBox style={{ paddingLeft: 6 }}>
        <Flex>
          {!!x.group_key && (
            <T size={12} b color={c.accent}>
              SUPERSET {list.findIndex((a) => a.group_key === x.group_key) + 1}
            </T>
          )}
          <T b size={19}>
            {x.name}
          </T>
          {!!x.notes && <T m>{x.notes}</T>}
        </Flex>
        <Btn
          icon={<Ellipsis color={c.ink} />}
          flat
          label="Exercise options"
          on={() => open({ x })}
        />
      </RowBox>
      <RowBox style={{ gap: 3 }}>
        {[
          'Set',
          'Last',
          ...fieldsFor(x.tracking_type).map((k) => labels(imperial)[k]),
          ...(rpe ? ['RPE'] : []),
          'Done',
        ].map((l, i, a) => (
          <View
            key={l}
            style={i === 0 || i === a.length - 1 ? { width: 48 } : { flex: i === 1 ? 1.3 : 1 }}
          >
            <T m size={12} center>
              {l}
            </T>
          </View>
        ))}
      </RowBox>
      {sets.map((s) => (
        <SetRow
          key={s.id}
          s={s}
          previous={prev.find((v) => v.set_number === s.set_number)}
          tracking={x.tracking_type}
          imperial={imperial}
          rpe={rpe}
          onEdit={(data) => update(s, data)}
          toggle={() => update(s, {}, true)}
          options={() => open({ x, s })}
          remove={() => remove(s)}
        />
      ))}
      <Btn text="+ Add set" on={() => write(() => appendSet(x.id, sets.at(-1)))} />
    </Card>
  )
}
export function Session() {
  useKeepAwake()
  const { params, go, nav, back } = usePage(),
    id = params.id,
    w = one('SELECT * FROM workouts WHERE id=?', id),
    past = !!w.ended_at,
    list = members(id),
    until = store((s) => s.rest),
    c = useC()
  const [menu, open] = useState<Row>({}),
    { x, s } = menu,
    close = () => open({})
  const [name, rename] = useState<string>(w.name || '')
  if (!w.id) return <Page back title="Workout closed" />
  function move(delta: number) {
    const pos = list.findIndex((a) => a.id === x.id),
      other = list[pos + delta]
    if (!other) return
    write(() => {
      patch('workout_exercises', x.id, { order_index: other.order_index })
      patch('workout_exercises', other.id, { order_index: x.order_index })
    })
    close()
  }
  function link(a: Row) {
    write(() => {
      const key = x.group_key || a.group_key || x.id
      for (const item of list)
        if (
          [x.id, a.id].includes(item.id) ||
          (item.group_key && [x.group_key, a.group_key].includes(item.group_key))
        )
          patch('workout_exercises', item.id, { group_key: key })
    })
    close()
  }
  const incomplete = val(
    'SELECT count(*) FROM sets s JOIN workout_exercises x ON x.id=s.workout_exercise_id WHERE workout_id=? AND is_completed=0',
    id,
  )
  return (
    <Page
      plain
      back
      title={past ? 'Edit workout' : 'Training'}
      action={
        <RowBox>
          {!past && <Timer start={w.started_at} />}
          <Btn
            main
            text={past ? 'Save' : 'Finish'}
            on={() => {
              if (!val('SELECT count(*) FROM performances WHERE workout_id=?', id))
                return Alert.alert('Complete a set first', 'Tap the check mark on a filled set.')
              open({ finish: true })
            }}
          />
        </RowBox>
      }
      fixed={
        <View style={{ marginHorizontal: 16, marginBottom: 8 }}>
          <Input
            label="Workout name"
            value={name}
            set={(v) => {
              rename(v)
              run('UPDATE workouts SET name=? WHERE id=?', v, id)
            }}
          />
        </View>
      }
    >
      <FlatList
        keyboardShouldPersistTaps="handled"
        data={list}
        contentContainerStyle={{ padding: 12, paddingBottom: 190, gap: 12 }}
        keyExtractor={(a) => String(a.id)}
        renderItem={({ item }) => <ExerciseBlock x={item} list={list} past={past} open={open} />}
        ListEmptyComponent={
          <Card>
            <Dumbbell color={c.accent} size={36} />
            <T b size={22}>
              Start with one movement
            </T>
            <T m>
              Select an exercise, fill a set, then tap the check mark. Tap a set number for more
              options.
            </T>
          </Card>
        }
        ListFooterComponent={
          <View style={{ gap: 14 }}>
            <Btn main text="+ Add exercise" on={() => go('Library', { workout: id })} />
            {!past && (
              <Btn
                danger
                flat
                text="Discard workout"
                on={() =>
                  ask(
                    'Discard this workout?',
                    'All its sets will be removed.',
                    () => {
                      rest(0)
                      eraseWorkout(id)
                      back()
                    },
                    'Discard',
                  )
                }
              />
            )}
          </View>
        }
      />
      {!past && !!until && (
        <View style={{ position: 'absolute', bottom: 34, left: 12, right: 12 }}>
          <RestTimer until={until} set={rest} />
        </View>
      )}
      <Sheet
        open={!!x || !!menu.finish}
        close={close}
        title={menu.finish ? 'Review workout' : s ? 'Set ' + s.set_number : x?.name || ''}
      >
        {menu.finish ? (
          <>
            <T>
              {incomplete
                ? incomplete +
                  ' incomplete sets and empty exercises will be removed. Close to keep editing.'
                : 'All sets complete. Ready to save?'}
            </T>
            <Form
              fields={[
                num('perceived_effort', 'Effort · 1 to 10', 1, 10, true, true),
                notes,
                choice('save', 'Save as template', ['No', 'Yes']),
              ]}
              defaults={w}
              submit={incomplete ? 'Remove incomplete & finish' : 'Confirm & finish'}
              save={({ save, ...v }) => {
                finish(id, v, save === 'Yes')
                if (!past) rest(0)
                close()
                if (past) back()
                else nav.replace('Summary', { id })
              }}
            />
          </>
        ) : s ? (
          <>
            {['normal', 'warmup', 'dropset', 'failure'].map((set_type) => (
              <Btn
                key={set_type}
                text={set_type}
                main={s.set_type === set_type}
                on={() => {
                  write(() => {
                    patch('sets', s.id, { set_type })
                    recalc(x.exercise_id)
                  }, past)
                  close()
                }}
              />
            ))}
          </>
        ) : x ? (
          <>
            <Form
              fields={[
                notes,
                num('rest_seconds', 'Rest in seconds · 0 to disable', 0, 3600, true, true),
              ]}
              defaults={x}
              submit="Save note & rest"
              save={(v) => {
                write(() => patch('workout_exercises', x.id, v))
                close()
              }}
            />
            <RowBox>
              <Btn text="Move up" on={() => move(-1)} />
              <Btn text="Move down" on={() => move(1)} />
            </RowBox>
            <Btn
              text="View history"
              on={() => {
                close()
                go('Exercise', { id: x.exercise_id })
              }}
            />
            <Btn
              text="Replace exercise"
              on={() =>
                ask(
                  'Replace this movement?',
                  'Its existing sets will be cleared.',
                  () => {
                    close()
                    go('Library', { workout: id, replace: x.id })
                  },
                  'Choose',
                )
              }
            />
            {list.length > 1 && <Title>Link as superset</Title>}
            {list
              .filter((a) => a.id !== x.id && (!a.group_key || a.group_key !== x.group_key))
              .map((a) => (
                <Btn key={a.id} text={a.name} on={() => link(a)} />
              ))}
            {!!x.group_key && (
              <Btn
                text="Unlink group"
                on={() => {
                  write(() =>
                    run(
                      'UPDATE workout_exercises SET group_key=NULL WHERE workout_id=? AND group_key=?',
                      id,
                      x.group_key,
                    ),
                  )
                  close()
                }}
              />
            )}
            <Btn
              danger
              text="Delete exercise"
              on={() =>
                ask('Delete exercise?', 'This removes its sets.', () => {
                  write(() => {
                    run('DELETE FROM workout_exercises WHERE id=?', x.id)
                    recalc(x.exercise_id)
                  }, past)
                  close()
                })
              }
            />
          </>
        ) : null}
      </Sheet>
    </Page>
  )
}
export function Summary() {
  const { params, go, back } = usePage(),
    id = params.id,
    w = one('SELECT * FROM workouts WHERE id=?', id),
    u = converter(),
    c = useC()
  if (!w.id) return <Page back title="Workout removed" />
  const sets = all(
      'SELECT * FROM performances WHERE workout_id=? ORDER BY workout_exercise_id,set_number',
      id,
    ),
    prs = sets.filter((s) => s.is_pr),
    list = members(id)
  const stats = [
    clock(Math.floor((w.ended_at - w.started_at) / 1000)),
    u('kg').fmt(sets.reduce((a, s) => a + s.volume, 0)) + ' volume',
    sets.length + ' sets',
    sets.reduce((a, s) => a + (s.reps || 0), 0) + ' reps',
    list.length + ' exercises',
    prs.length + ' records',
  ]
  return (
    <Page
      back
      title="Session summary"
      action={<Btn text="Edit" on={() => go('Session', { id })} />}
    >
      <Card>
        <T m>{w.date}</T>
        <T size={28} b>
          {w.name}
        </T>
        <T b color={c.accent}>
          {stats.join('  ·  ')}
        </T>
        {!!w.perceived_effort && <T>Effort {w.perceived_effort}/10</T>}
        {!!w.notes && <T>{w.notes}</T>}
      </Card>
      <Btn
        main
        text="Share summary"
        on={() =>
          Share.share({
            message: [
              w.name + ' · ' + w.date,
              stats.join(' · '),
              ...list.map(
                (x) =>
                  x.name +
                  ' — ' +
                  sets
                    .filter((s) => s.workout_exercise_id === x.id)
                    .map((s) => pretty(s, u))
                    .join(', '),
              ),
              'FitTrack',
            ].join('\n'),
          })
        }
      />
      {list.map((x) => (
        <Card key={x.id}>
          <T b size={18}>
            {x.name}
          </T>
          {!!x.notes && <T m>{x.notes}</T>}
          {sets
            .filter((s) => s.workout_exercise_id === x.id)
            .map((s) => (
              <View key={s.id}>
                <T>
                  {s.set_number} · {pretty(s, u)}
                  {s.set_type !== 'normal' ? ' · ' + s.set_type : ''}
                  {s.rpe ? ' · RPE ' + s.rpe : ''}
                </T>
                {!!s.is_pr && (
                  <T size={14} b color={c.other}>
                    ★ {s.pr_reason}
                  </T>
                )}
              </View>
            ))}
        </Card>
      ))}
      <Btn
        danger
        flat
        text="Delete workout"
        on={() =>
          ask('Delete workout?', 'Your records and goals will be recalculated.', () => {
            eraseWorkout(id)
            back()
          })
        }
      />
    </Page>
  )
}
````

## src/services/alerts.ts

````typescript
import * as N from 'expo-notifications'
import { Platform, Alert, Linking } from 'react-native'
import { all, store, setPref, toast, type Row } from '../db'
const channelId = 'training'
N.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
})
export async function permission(request = true) {
  if (Platform.OS === 'android')
    await N.setNotificationChannelAsync(channelId, {
      name: 'Training and daily reminders',
      importance: N.AndroidImportance.HIGH,
      vibrationPattern: [0, 300, 150, 300],
      sound: 'default',
    })
  let p = await N.getPermissionsAsync()
  if (request && !p.granted && p.canAskAgain) p = await N.requestPermissionsAsync()
  if (request && !p.granted)
    Alert.alert(
      'Notifications are off',
      'You can still log everything. Enable notifications in device settings for background alerts.',
      [{ text: 'Later' }, { text: 'Settings', onPress: () => void Linking.openSettings() }],
    )
  return p.granted
}
let pending = Promise.resolve()
export function rest(seconds: number) {
  const until = seconds > 0 ? Date.now() + seconds * 1000 : 0
  setPref('restUntil', until)
  store.setState({ rest: until })
  pending = pending
    .then(async () => {
      await N.cancelScheduledNotificationAsync('fit-rest')
      if (until > Date.now() && (await permission(false)) && store.getState().rest === until)
        await N.scheduleNotificationAsync({
          identifier: 'fit-rest',
          content: {
            title: 'Rest complete',
            body: 'Ready when you are.',
            sound: 'default',
            vibrate: [0, 400, 200, 400],
          },
          trigger: { type: N.SchedulableTriggerInputTypes.DATE, channelId, date: new Date(until) },
        })
    })
    .catch(() => toast('Background timer unavailable. Keep FitTrack open.'))
}
export function scheduleInputs(r: Row, workoutDays: number[]) {
  const [h, m] = r.time.split(':').map(Number),
    [eh, em] = (r.end_time || r.time).split(':').map(Number)
  const result: N.NotificationTriggerInput[] = []
  if (r.type === 'water') {
    for (
      let t = h * 60 + m;
      t <= eh * 60 + em;
      t += Math.max(1, Number(r.interval_hours) || 1) * 60
    )
      result.push({
        type: N.SchedulableTriggerInputTypes.DAILY,
        channelId,
        hour: Math.floor(t / 60),
        minute: t % 60,
      })
  } else
    for (const d of r.type === 'workout'
      ? workoutDays
      : r.days_of_week.split(',').filter(Boolean).map(Number))
      result.push({
        type: N.SchedulableTriggerInputTypes.WEEKLY,
        channelId,
        weekday: d + 1,
        hour: h,
        minute: m,
      })
  return result
}
let queue = Promise.resolve()
export function syncReminders() {
  queue = queue
    .then(async () => {
      const days = all(
        'SELECT day_of_week FROM program_days d JOIN programs p ON p.id=d.program_id WHERE is_active=1 AND template_id IS NOT NULL',
      ).map((r) => r.day_of_week)
      const enabled = all('SELECT * FROM reminders WHERE is_enabled=1')
      const jobs = enabled.flatMap((r) =>
        scheduleInputs(r, days).map((trigger, i) => ({
          identifier: 'fit-daily-' + r.id + '-' + i,
          trigger,
          content: {
            title: r.title,
            body: 'Take a moment for yourself when you’re ready.',
            sound: 'default',
          },
        })),
      )
      for (const n of await N.getAllScheduledNotificationsAsync())
        if (n.identifier.startsWith('fit-daily-'))
          await N.cancelScheduledNotificationAsync(n.identifier)
      if (!jobs.length || !(await permission(false))) return
      if (jobs.length > 60) toast('Only the first 60 reminder times can run. Reduce the schedule.')
      for (const job of jobs.slice(0, 60)) await N.scheduleNotificationAsync(job)
    })
    .catch(() => toast('Could not schedule all alerts. Check notification settings.'))
  return queue
}
````

## src/services/backup.ts

````typescript
import { isMatch } from 'date-fns'
import { File, Paths } from 'expo-file-system'
import * as Sharing from 'expo-sharing'
import * as Picker from 'expo-document-picker'
import { Alert } from 'react-native'
import { tables, migrations } from '../db/schema'
import {
  all,
  add,
  reset,
  write,
  pref,
  setPref,
  store,
  toast,
  fail,
  dismissToast,
  val,
  type Row,
} from '../db'
import { date } from './math'
import { rest, syncReminders } from './alerts'
const version = migrations.length
const csvCell = (v: unknown) => {
  let s = String(v ?? '')
  if (typeof v === 'string' && /^[=+@\-\t\r]/.test(s)) s = "'" + s
  return '"' + s.replaceAll('"', '""') + '"'
}
export function csv() {
  const fields = [
    'workout_id',
    'date',
    'workout',
    'started_at',
    'ended_at',
    'notes',
    'perceived_effort',
    'exercise',
    'set_number',
    'weight_kg',
    'reps',
    'distance_m',
    'duration_seconds',
    'set_type',
    'rpe',
    'is_completed',
    'pr_reason',
  ]
  const rows = all(
    'SELECT s.*,w.id workout_id,w.name workout,w.started_at,w.ended_at,w.date,w.notes,w.perceived_effort,e.name exercise FROM workouts w LEFT JOIN workout_exercises x ON x.workout_id=w.id LEFT JOIN exercises e ON e.id=x.exercise_id LEFT JOIN sets s ON x.id=s.workout_exercise_id ORDER BY w.started_at,x.order_index,s.set_number',
  )
  return [fields.join(','), ...rows.map((r) => fields.map((k) => csvCell(r[k])).join(','))].join(
    '\r\n',
  )
}
export async function exportData(kind: 'csv' | 'json') {
  if (!(await Sharing.isAvailableAsync())) throw Error('Sharing is unavailable on this device.')
  const f = new File(Paths.cache, 'FitTrack-' + date() + '-' + Date.now() + '.' + kind)
  try {
    if (kind === 'csv') await f.write(csv())
    else {
      const data = Object.fromEntries(tables.map((t) => [t, all('SELECT * FROM ' + t)]))
      for (const p of data.progress_photos) p.uri = await new File(p.uri).base64()
      await f.write(JSON.stringify({ app: 'FitTrack', version, data }))
    }
    await Sharing.shareAsync(f.uri, {
      mimeType: kind === 'csv' ? 'text/csv' : 'application/json',
      dialogTitle: 'Save a private copy',
    })
  } finally {
    if (f.exists) f.delete()
  }
}
const oldPhotos = () => all('SELECT uri FROM progress_photos').map((r) => new File(r.uri))
function cleanup(files: File[]) {
  for (const f of files)
    try {
      if (f.exists && f.uri.startsWith(Paths.document.uri) && f.name.startsWith('progress-'))
        f.delete()
    } catch {
      toast('Some local photo files could not be removed.')
    }
}
export function checkBackup(obj: Row) {
  if (
    obj.app !== 'FitTrack' ||
    obj.version !== version ||
    !obj.data ||
    obj.data.user_profile?.length !== 1
  )
    throw Error('Select a compatible FitTrack JSON backup.')
  for (const t of tables) {
    const cols = all('PRAGMA table_info(' + t + ')').map((c) => c.name)
    if (
      !Array.isArray(obj.data[t]) ||
      obj.data[t].some(
        (r: Row) =>
          !r ||
          Object.keys(r).length !== cols.length ||
          cols.some(
            (k) =>
              !Object.hasOwn(r, k) ||
              (r[k] !== null && typeof r[k] !== 'string' && !Number.isFinite(r[k])),
          ),
      )
    )
      throw Error('Invalid backup data for ' + t)
  }
  const invalid = () => {
    throw Error('Some dates or profile values in this backup are invalid.')
  }
  const profile = obj.data.user_profile[0]
  if (
    typeof profile.name !== 'string' ||
    !profile.name.trim() ||
    !isMatch(profile.date_of_birth, 'yyyy-MM-dd') ||
    profile.id !== 1
  )
    invalid()
  for (const t of tables)
    for (const r of obj.data[t]) {
      if (
        'date' in r &&
        (typeof r.date !== 'string' ||
          r.date.length !== 10 ||
          !isMatch(r.date, 'yyyy-MM-dd') ||
          r.date < '1900-01-01')
      )
        invalid()
      if ('name' in r && typeof r.name !== 'string') invalid()
    }
  return obj.data as Record<string, Row[]>
}
export function restoreRows(data: Record<string, Row[]>) {
  const lock = pref('lock', '0')
  write(() => {
    reset(false)
    for (const t of tables) for (const row of data[t]) add(t, row)
    if (val('PRAGMA foreign_key_check')) throw Error('Broken links in this backup.')
    setPref('lock', lock)
    setPref('restUntil', 0)
  }, true)
}
async function restore(data: Record<string, Row[]>) {
  const old = oldPhotos(),
    fresh: File[] = []
  try {
    for (const p of data.progress_photos) {
      if (typeof p.uri !== 'string' || !p.uri || !/^[a-zA-Z0-9+/]+={0,2}$/.test(p.uri))
        throw Error('Invalid image data.')
      const dest = new File(Paths.document, 'progress-' + Date.now() + '-' + fresh.length + '.jpg')
      fresh.push(dest)
      await dest.write(p.uri, { encoding: 'base64' })
      p.uri = dest.uri
    }
    restoreRows(data)
  } catch (e) {
    cleanup(fresh)
    throw e
  }
  cleanup(old)
  dismissToast()
  rest(0)
  await syncReminders()
  toast('Backup restored')
}
export async function importData() {
  const result = await Picker.getDocumentAsync({
    type: ['application/json', 'text/plain', 'application/octet-stream'],
    copyToCacheDirectory: true,
  })
  if (result.canceled) return
  const f = new File(result.assets[0].uri)
  try {
    const data = checkBackup(JSON.parse(await f.text()))
    Alert.alert(
      'Replace all current data?',
      data.workouts.length +
        ' workouts and ' +
        data.progress_photos.length +
        ' photos will be restored. This replaces your log.',
      [
        { text: 'Cancel' },
        { text: 'Replace', style: 'destructive', onPress: () => void restore(data).catch(fail) },
      ],
    )
  } finally {
    if (f.exists && f.uri.startsWith(Paths.cache.uri)) f.delete()
  }
}
export function wipe() {
  const photos = oldPhotos()
  write(() => reset())
  cleanup(photos)
  rest(0)
  void syncReminders()
  store.setState({ toast: '', undo: undefined })
}
````

## src/services/math.ts

````typescript
import {
  format,
  parseISO,
  addDays,
  differenceInCalendarDays,
  eachDayOfInterval,
  startOfWeek,
  subMonths,
} from 'date-fns'
export type Point = { date: string; value: number }
export const date = (d = new Date()) => format(d, 'yyyy-MM-dd')
export const shift = (s: string, n: number) => date(addDays(parseISO(s), n))
export const ranges = ['1W', '1M', '3M', '6M', '1Y', 'All']
export const since = (range: string, end = date()) =>
  range === 'All'
    ? '0001-01-01'
    : range === '1W'
      ? shift(end, -6)
      : date(subMonths(parseISO(end), range === '1Y' ? 12 : parseInt(range)))
export const week = (d: string, sun = false) =>
  date(startOfWeek(parseISO(d), { weekStartsOn: sun ? 0 : 1 }))
export const round = (n: number, p = 1) => Number(n.toFixed(p))
export const clock = (s: number) =>
  [Math.floor(s / 3600), Math.floor(s / 60) % 60, Math.floor(s % 60)]
    .slice(s >= 3600 ? 0 : 1)
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
export const units = {
  kg: ['lb', 2.20462262185],
  cm: ['in', 1 / 2.54],
  km: ['mi', 1 / 1.609344],
  ml: ['fl oz', 1 / 29.5735295625],
  L: ['fl oz', 1000 / 29.5735295625],
} as const
export function measure(u: string, imperial: boolean) {
  const pair = imperial ? units[u as keyof typeof units] : undefined
  const factor = pair?.[1] ?? 1
  return {
    label: pair?.[0] ?? u,
    display: (n: number) => n * factor,
    store: (n: number) => n / factor,
  }
}
export const epley = (weight: number, reps: number) => weight * (1 + reps / 30)
export type SetData = {
  weight_kg?: number | null
  reps?: number | null
  set_type?: string
  is_completed?: number
}
export const volume = (s: SetData) =>
  s.is_completed && s.set_type !== 'warmup' ? (s.weight_kg || 0) * (s.reps || 0) : 0
export const totalVolume = (sets: SetData[]) => sets.reduce((a, s) => a + volume(s), 0)
export function bmi(kg: number, cm: number) {
  const value = kg / (cm / 100) ** 2
  return {
    value,
    category:
      value < 18.5 ? 'Underweight' : value < 25 ? 'Normal' : value < 30 ? 'Overweight' : 'Obesity',
  }
}
export const lean = (kg: number, fat: number) => kg * (1 - fat / 100)
export function energy(
  kg: number,
  cm: number,
  age: number,
  sex: string,
  factor: number,
  goal: string,
) {
  const base = 10 * kg + 6.25 * cm - 5 * age
  const bmr = base + (sex === 'Male' ? 5 : sex === 'Female' ? -161 : -78),
    tdee = bmr * factor,
    adjust = goal === 'Lose fat' ? -500 : goal === 'Build muscle' ? 300 : 0
  return { bmr, tdee, adjust, kcal: Math.round(tdee + adjust), protein: Math.round(kg * 1.8) }
}
export function moving(points: Point[]) {
  let sum = 0,
    left = 0
  return points.map(({ date, value }, i) => {
    sum += value
    const min = shift(date, -6)
    while (points[left].date < min) sum -= points[left++].value
    return { date, value: sum / (i - left + 1) }
  })
}
export function streak(
  days: string[],
  plans: { date: string; rest_days: string }[],
  today = date(),
) {
  const completed = new Set(days)
  let current = 0,
    longest = 0,
    i = 0,
    rest = ''
  const start = [...days.map(String), ...plans.map((p) => p.date)].sort()[0]
  if (!start || start > today) return { current, longest }
  for (const d of eachDayOfInterval({ start: parseISO(start), end: parseISO(today) })) {
    const key = date(d)
    while (i < plans.length && plans[i].date <= key) rest = plans[i++].rest_days
    if (completed.has(key) || rest.includes(String(d.getDay()))) current++
    else if (key !== today) current = 0
    longest = Math.max(current, longest)
  }
  return { current, longest }
}
export function progress(start: number, target: number, now: number) {
  const ratio = (now - start) / (target - start)
  return {
    fraction: Math.min(1, Math.max(0, ratio)),
    remaining: ratio >= 1 ? 0 : Math.abs(now - target),
    achieved: ratio >= 1,
  }
}
export function forecast(points: Point[], target: number, today = date()) {
  const values = points.filter((p) => p.date >= shift(today, -29) && p.date <= today)
  const n = values.length
  if (n < 2) return null
  let x = 0,
    y = 0,
    xx = 0,
    xy = 0
  for (const p of values) {
    const t = differenceInCalendarDays(parseISO(p.date), parseISO(today))
    x += t
    y += p.value
    xx += t * t
    xy += t * p.value
  }
  const slope = (n * xy - x * y) / (n * xx - x * x),
    days = (target - (y - slope * x) / n) / slope
  return Number.isFinite(days) && days > 0 && days < 36500 ? shift(today, Math.ceil(days)) : null
}
export type Performance = SetData & {
  id: number
  workout_id: number
  distance_m?: number
  duration_seconds?: number
}
// Input is ordered by workout start and completion time for one exercise.
export function records(sets: Performance[]) {
  let heavy = 0,
    max = 0,
    bestVolume = 0,
    session = 0,
    workout = -1,
    reps = 0,
    longest = 0,
    farthest = 0
  const byWeight = new Map<number, number>(),
    badges = new Map<number, string[]>()
  for (const s of sets) {
    if (!s.is_completed || s.set_type === 'warmup') continue
    if (workout !== s.workout_id) {
      session = 0
      workout = s.workout_id
    }
    const w = s.weight_kg ?? 0,
      r = s.reps ?? 0,
      rm = epley(w, r),
      reasons: string[] = []
    if (w > heavy) {
      heavy = w
      reasons.push('Heaviest')
    }
    if (rm > max) {
      max = rm
      reasons.push('Estimated 1RM')
    }
    if (r > (byWeight.get(w) ?? 0)) {
      byWeight.set(w, r)
      reasons.push('Reps at load')
    }
    reps = Math.max(reps, r)
    session += volume(s)
    if (session > bestVolume) {
      bestVolume = session
      reasons.push('Session volume')
    }
    if ((s.duration_seconds ?? 0) > longest) {
      longest = s.duration_seconds!
      reasons.push('Duration')
    }
    if ((s.distance_m ?? 0) > farthest) {
      farthest = s.distance_m!
      reasons.push('Distance')
    }
    if (reasons.length) badges.set(s.id, reasons)
  }
  return { badges, heavy, max, bestVolume, reps, longest, farthest }
}
export function sleepHours(start: number, end: number) {
  return (end - start) / 3600000
}
````

## src/services/training.ts

````typescript
import { add, all, one, run, val, write, patch, active, recalc, type Row } from '../db'
import { date, clock } from './math'
export const fieldsFor = (t: string) =>
  t === 'duration'
    ? ['duration_seconds']
    : t === 'distance_duration'
      ? ['distance_m', 'duration_seconds']
      : t === 'reps_only'
        ? ['reps']
        : ['weight_kg', 'reps']
export const setValues = (s: Row) => ({
  weight_kg: s.weight_kg ?? null,
  reps: s.reps ?? null,
  distance_m: s.distance_m ?? null,
  duration_seconds: s.duration_seconds ?? null,
  rpe: s.rpe ?? null,
})
export function pretty(s: Row, u: (unit: string) => { fmt: (x: number, n?: number) => string }) {
  return (
    [
      s.weight_kg != null ? u('kg').fmt(s.weight_kg, 2) : '',
      s.reps != null ? s.reps + ' reps' : '',
      s.distance_m ? u('km').fmt(s.distance_m / 1000, 2) : '',
      s.duration_seconds ? clock(s.duration_seconds) : '',
    ]
      .filter(Boolean)
      .join(' × ') || '—'
  )
}
export const members = (id: number) =>
  all(
    'SELECT x.*,e.name,e.tracking_type,e.rest_seconds rest FROM workout_exercises x JOIN exercises e ON x.exercise_id=e.id WHERE workout_id=? ORDER BY order_index,x.id',
    id,
  )
export const setsFor = (id: number) =>
  all('SELECT * FROM sets WHERE workout_exercise_id=? ORDER BY set_number,id', id)
export function appendSet(id: number, s: Row = {}) {
  add('sets', {
    workout_exercise_id: id,
    set_number: val(
      'SELECT coalesce(max(set_number),0)+1 FROM sets WHERE workout_exercise_id=?',
      id,
    ),
    ...setValues(s),
    set_type: s.set_type || 'normal',
  })
}
export function start(template?: number, repeat?: number) {
  const existing = active()
  if (existing.id) return existing.id
  let id = 0
  write(() => {
    const source = repeat
      ? one('SELECT * FROM workouts WHERE id=?', repeat)
      : one('SELECT * FROM workout_templates WHERE id=?', template ?? -1)
    id = add('workouts', {
      name: source.name || 'Open workout',
      started_at: Date.now(),
      date: date(),
      template_id: template ?? source.template_id ?? null,
    })
    const list = repeat
      ? members(repeat)
      : all(
          'SELECT * FROM template_exercises WHERE template_id=? ORDER BY order_index',
          template ?? -1,
        )
    list.forEach((x, i) => {
      const xid = add('workout_exercises', {
        workout_id: id,
        exercise_id: x.exercise_id,
        order_index: i,
        group_key: x.group_key,
        rest_seconds: x.rest_seconds,
        notes: x.notes ?? null,
      })
      if (repeat)
        setsFor(x.id)
          .filter((s) => s.is_completed)
          .forEach((s) => appendSet(xid, s))
      else
        for (let n = 0; n < x.default_sets; n++)
          appendSet(xid, {
            weight_kg: x.default_weight_kg,
            reps: x.default_reps,
            distance_m: x.metres,
            duration_seconds: x.seconds,
          })
    })
  })
  return id
}
export function eraseWorkout(id: number) {
  write(() => {
    const ex = members(id)
    run('DELETE FROM workouts WHERE id=?', id)
    ex.forEach((x) => recalc(x.exercise_id))
  }, true)
}
export function finish(id: number, v: Row, template: boolean) {
  write(() => {
    run(
      'DELETE FROM sets WHERE is_completed=0 AND workout_exercise_id IN (SELECT id FROM workout_exercises WHERE workout_id=?)',
      id,
    )
    run(
      'DELETE FROM workout_exercises WHERE workout_id=? AND NOT EXISTS (SELECT 1 FROM sets WHERE workout_exercise_id=workout_exercises.id)',
      id,
    )
    const list = members(id)
    if (!list.length) throw Error('Complete at least one set before finishing.')
    const w = one('SELECT * FROM workouts WHERE id=?', id)
    patch('workouts', id, {
      ...v,
      name: w.name.trim() || 'Workout',
      ended_at: w.ended_at || Date.now(),
    })
    if (template) {
      const tid = add('workout_templates', { name: w.name || 'Workout', notes: v.notes })
      for (const x of list) {
        const sets = setsFor(x.id),
          s = sets.find((r) => r.set_type === 'normal') || sets[0]
        add('template_exercises', {
          template_id: tid,
          exercise_id: x.exercise_id,
          order_index: x.order_index,
          default_sets: Math.min(100, sets.length),
          default_reps: s.reps,
          default_weight_kg: s.weight_kg,
          seconds: s.duration_seconds,
          metres: s.distance_m,
          rest_seconds: x.rest_seconds,
          group_key: x.group_key,
        })
      }
    }
    list.forEach((x) => recalc(x.exercise_id))
  }, true)
}
````

## tests/components.test.tsx

````tsx
import { render, fireEvent, act } from '@testing-library/react-native'
import { SetRow } from '../src/components/SetRow'
import { RestTimer } from '../src/components/RestTimer'
jest.mock('react-native-gesture-handler/ReanimatedSwipeable', () => require('react-native').View)
jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: { View: require('react-native').View, createAnimatedComponent: (v: unknown) => v },
  ZoomIn: { springify: () => undefined },
  FadeInDown: { duration: () => undefined },
}))
jest.mock('react-native-gifted-charts', () => ({}))
jest.mock('@react-navigation/native', () => ({
  useRoute: () => ({ params: { id: 1 } }),
  useIsFocused: () => true,
  useNavigation: () => ({ replace: jest.fn() }),
}))
test('set copies previous values and completes in a tap', async () => {
  const onEdit = jest.fn(),
    toggle = jest.fn()
  const view = await render(
    <SetRow
      s={{ id: 1, set_number: 1, weight_kg: 60, reps: 8, set_type: 'normal' }}
      tracking="weight_reps"
      imperial={false}
      rpe={false}
      previous={{ weight_kg: 55, reps: 7 }}
      onEdit={onEdit}
      toggle={toggle}
      options={jest.fn()}
      remove={jest.fn()}
    />,
  )
  await fireEvent.press(view.getByLabelText('Copy previous set'))
  expect(onEdit).toHaveBeenCalledWith(expect.objectContaining({ weight_kg: 55, reps: 7 }))
  await fireEvent.press(view.getByLabelText('Complete set 1'))
  expect(toggle).toHaveBeenCalledTimes(1)
})
test('timer adds, subtracts, skips and expires using wall time', async () => {
  jest.useFakeTimers()
  try {
    const set = jest.fn(),
      view = await render(<RestTimer until={Date.now() + 30000} set={set} />)
    await fireEvent.press(view.getByText('+15'))
    expect(set).toHaveBeenCalledWith(45)
    await fireEvent.press(view.getByText('−15'))
    expect(set).toHaveBeenCalledWith(15)
    await fireEvent.press(view.getByText('Skip'))
    expect(set).toHaveBeenCalledWith(0)
    set.mockClear()
    await act(async () => {
      jest.advanceTimersByTime(31000)
    })
    expect(set).toHaveBeenCalledWith(0)
  } finally {
    jest.useRealTimers()
  }
})

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}))
jest.mock('expo-local-authentication', () => ({}))
import { Onboarding } from '../src/screens/Settings'
import { init, profile, latestWeight, all } from '../src/db'
test('complete onboarding and create the starting weight goal', async () => {
  init()
  const v = await render(<Onboarding />)
  await fireEvent.changeText(v.getByLabelText('Name'), 'Riya')
  await fireEvent.changeText(v.getByLabelText('Date of birth'), '2001-02-23')
  await fireEvent.changeText(v.getByLabelText('Height · cm'), '165')
  await fireEvent.press(v.getByText('Continue'))
  await fireEvent.changeText(v.getByLabelText('Current weight · kg'), '70')
  await fireEvent.changeText(v.getByLabelText('Goal weight · kg'), '65')
  await fireEvent.press(v.getByText('Continue'))
  await fireEvent.press(v.getByText('Skip'))
  await fireEvent.press(v.getByText('Maybe later'))
  expect(profile().name).toBe('Riya')
  expect(latestWeight()).toBe(70)
  expect(all('SELECT * FROM goals')[0].target_value).toBe(65)
})
jest.mock('expo-keep-awake', () => ({ useKeepAwake: () => {} }))
jest.mock('expo-haptics', () => ({
  notificationAsync: async () => {},
  NotificationFeedbackType: { Success: 1 },
}))
jest.mock('../src/services/alerts', () => ({ rest: jest.fn(), syncReminders: jest.fn() }))
import { Session, Summary } from '../src/screens/Training'
import { start } from '../src/services/training'
import { add, write, one, dismissToast } from '../src/db'
import { rest } from '../src/services/alerts'
test('log a working set, finish, remove unused sets and view the summary', async () => {
  init()
  write(() =>
    add('user_profile', {
      name: 'Sam',
      unit_system: 'metric',
      height_cm: 172,
      date_of_birth: '2000-01-01',
    }),
  )
  start(1)
  const screen = await render(<Session />)
  await fireEvent.changeText(screen.getAllByLabelText('kg set 1')[0], '60')
  await fireEvent.press(screen.getAllByLabelText('Complete set 1')[0])
  expect(rest).toHaveBeenCalledWith(90)
  expect(one('SELECT * FROM performances')).toMatchObject({ volume: 480, is_pr: 1 })
  await fireEvent.press(screen.getByText('Finish'))
  await fireEvent.press(screen.getByText('Remove incomplete & finish'))
  expect(one('SELECT count(*) n FROM sets').n).toEqual(1)
  dismissToast()
  await screen.unmount()
  const summary = await render(<Summary />)
  expect(summary.getByText(/480 kg volume/)).toBeTruthy()
  expect(summary.getByText(/Heaviest/)).toBeTruthy()
})
````

## tests/database.test.ts

````typescript
import { init, all, add, run, val, write, active, patch, recalc, profile, goalNow } from '../src/db'
import { tables, migrations, migrate } from '../src/db/schema'
import { library } from '../src/db/seed'
import { start, finish, eraseWorkout, members, setsFor } from '../src/services/training'
import { checkBackup, restoreRows, csv } from '../src/services/backup'
import { date } from '../src/services/math'
import { openDatabaseSync } from 'expo-sqlite'
beforeEach(() => {
  init()
  write(() =>
    add('user_profile', {
      name: 'Sam',
      unit_system: 'metric',
      height_cm: 172,
      date_of_birth: '2000-01-01',
    }),
  )
})
test('migrations seed exactly once with FK integrity', () => {
  expect(val('PRAGMA user_version')).toBe(migrations.length)
  expect(library.length).toBeGreaterThanOrEqual(120)
  expect(val('SELECT count(*) FROM exercises')).toBe(library.length)
  expect(val('SELECT count(*) FROM programs')).toBe(3)
  expect(val('SELECT count(*) FROM program_days')).toBe(21)
  expect(all('PRAGMA foreign_key_check')).toEqual([])
  const db = openDatabaseSync('test'),
    fn = jest.fn()
  migrate(db, fn)
  migrate(db, fn)
  expect(fn).toHaveBeenCalledTimes(1)
  expect(() => run('INSERT INTO sets(workout_exercise_id,set_number) VALUES(999,1)')).toThrow()
})
function session(weight: number) {
  const id = start(1)
  expect(start()).toBe(id)
  expect(active().id).toBe(id)
  const x = members(id)[0],
    s = setsFor(x.id)[0]
  write(() => {
    patch('sets', s.id, { weight_kg: weight, is_completed: 1, completed_at: Date.now() })
    recalc(x.exercise_id)
  })
  finish(id, { notes: 'test', perceived_effort: 7 }, false)
  return { id, x, s }
}
test('finish trims sets, repeat and deletion repair records and goals', () => {
  const a = session(80)
  expect(val('SELECT count(*) FROM sets')).toBe(1)
  expect(val('SELECT volume FROM performances')).toBe(640)
  const id = start(undefined, a.id)
  expect(setsFor(members(id)[0].id)[0]).toMatchObject({ weight_kg: 80, is_completed: 0 })
  eraseWorkout(id)
  const b = session(60)
  expect(val('SELECT pr_reason FROM sets WHERE id=?', b.s.id)).not.toContain('Heaviest')
  eraseWorkout(a.id)
  expect(val('SELECT pr_reason FROM sets WHERE id=?', b.s.id)).toContain('Heaviest')
  expect(goalNow({ type: 'exercise_weight', exercise_id: b.x.exercise_id })).toBe(60)
  expect(goalNow({ type: 'exercise_reps', exercise_id: b.x.exercise_id })).toBe(8)
  expect(goalNow({ type: 'frequency' })).toBe(1)
  expect(csv()).toContain('"Bench press"')
})
test('JSON rows round trip and failed import rolls back', () => {
  session(75)
  const data = JSON.parse(
    JSON.stringify(Object.fromEntries(tables.map((t) => [t, all('SELECT * FROM ' + t)]))),
  )
  const backup = { app: 'FitTrack', version: migrations.length, data }
  write(() => run("UPDATE user_profile SET name='Changed'"))
  restoreRows(checkBackup(backup))
  expect(profile().name).toBe('Sam')
  data.sets[0].workout_exercise_id = 888
  expect(() => restoreRows(checkBackup(backup))).toThrow()
  expect(val('SELECT volume FROM performances')).toBe(600)
  data.sets[0]['illegal column'] = 1
  expect(() => checkBackup(backup)).toThrow()
})
test('invalid entry rolls back all related writes', () => {
  expect(() =>
    write(() => {
      add('water_logs', { amount_ml: 250, date: date(), logged_at: 1 })
      add('body_metrics', { weight_kg: 5, date: date() })
    }),
  ).toThrow()
  expect(val('SELECT count(*) FROM water_logs')).toBe(0)
})

test('five-year scale history, indexed queries and record rebuild', () => {
  const ex = val('SELECT min(id) FROM exercises')
  write(() => {
    for (let i = 0; i < 2000; i++) {
      const workout_id = add('workouts', {
        name: 'Training',
        date: date(new Date(2020, 0, i + 1)),
        started_at: 100000 * i,
        ended_at: 100000 * i + 60000,
      })
      const workout_exercise_id = add('workout_exercises', {
        workout_id,
        exercise_id: ex,
        order_index: 0,
      })
      for (let j = 1; j <= 3; j++)
        add('sets', {
          workout_exercise_id,
          set_number: j,
          weight_kg: 50 + (i % 20),
          reps: 8,
          is_completed: 1,
          completed_at: 100000 * i + j,
        })
    }
    recalc(ex)
  })
  expect(val('SELECT count(*) FROM performances')).toBe(6000)
  expect(val('SELECT sum(volume) FROM performances')).toBe(2000 * 3 * 59.5 * 8)
  expect(val('SELECT count(*) FROM sets WHERE is_pr=1')).toBeGreaterThan(0)
  expect(
    all("EXPLAIN QUERY PLAN SELECT date FROM workouts WHERE date>'2024-01-01'")[0].detail,
  ).toContain('workouts_date')
}, 20000)
````

## tests/math.test.ts

````typescript
import {
  epley,
  volume,
  totalVolume,
  energy,
  bmi,
  lean,
  measure,
  records,
  sleepHours,
  streak,
  forecast,
  moving,
  progress,
  week,
  shift,
  since,
  clock,
} from '../src/services/math'
import { scheduleInputs } from '../src/services/alerts'
test('Epley, set volume and excluded sets', () => {
  expect(epley(90, 10)).toBe(120)
  const s = { weight_kg: 60, reps: 8, is_completed: 1 }
  expect(volume(s)).toBe(480)
  expect(totalVolume([s, { ...s, set_type: 'warmup' }, { ...s, is_completed: 0 }])).toBe(480)
})
test.each([
  [17, 'Underweight'],
  [18.5, 'Normal'],
  [25, 'Overweight'],
  [30, 'Obesity'],
] as const)('BMI %s', (n, name) => expect(bmi(n * 4, 200).category).toBe(name))
test('nutrition and lean mass', () => {
  expect(lean(80, 25)).toBe(60)
  expect(energy(80, 180, 30, 'Male', 1.2, 'Lose fat')).toMatchObject({
    bmr: 1780,
    tdee: 2136,
    kcal: 1636,
    protein: 144,
  })
  expect(energy(80, 180, 30, 'Female', 1.2, 'Build muscle')).toMatchObject({
    bmr: 1614,
    kcal: 2237,
  })
  expect(energy(80, 180, 30, 'Unspecified', 1.2, 'Stay active').adjust).toBe(0)
})
test.each([
  ['kg', 2.20462262],
  ['cm', 0.393700787],
  ['km', 0.62137119],
  ['ml', 0.03381402],
  ['L', 33.81402],
] as const)('converts %s and round-trips', (unit, factor) => {
  const m = measure(unit, true)
  expect(m.display(1)).toBeCloseTo(factor, 5)
  expect(m.store(m.display(78.55))).toBeCloseTo(78.55, 9)
  expect(measure(unit, false).display(10)).toBe(10)
})
const pts = [
  { date: '2026-01-01', value: 80 },
  { date: '2026-01-07', value: 74 },
  { date: '2026-01-08', value: 73 },
]
test('moving average uses dates rather than sample count', () =>
  expect(moving(pts).map((p) => p.value)).toEqual([80, 77, 73.5]))
test('descending and increasing goals, sparse forecasts', () => {
  expect(progress(80, 70, 75)).toEqual({ fraction: 0.5, remaining: 5, achieved: false })
  expect(progress(10, 15, 16).achieved).toBe(true)
  expect(forecast(pts, 70, '2026-01-08')).toBe('2026-01-11')
  expect(forecast(pts, 85, '2026-01-08')).toBeNull()
  expect(forecast(pts, 70, '2026-03-01')).toBeNull()
})
test('streak respects changing plans and allows today to remain open', () => {
  expect(
    streak(['2026-01-02', '2026-01-05'], [{ date: '2026-01-03', rest_days: '6,0' }], '2026-01-06'),
  ).toEqual({ current: 4, longest: 4 })
  expect(streak(['2026-01-02', '2026-01-05'], [], '2026-01-07')).toEqual({ current: 0, longest: 1 })
})
test('records recalculate after deleting a stronger session', () => {
  const s = { weight_kg: 50, reps: 8, is_completed: 1, id: 1, workout_id: 1 },
    second = { ...s, id: 2, reps: 9 },
    third = { ...s, id: 3, weight_kg: 60, workout_id: 2 }
  const a = records([s, second, third, { ...s, id: 4, weight_kg: 200, set_type: 'warmup' }])
  expect(a.badges.get(2)).toEqual(['Estimated 1RM', 'Reps at load', 'Session volume'])
  expect(a.badges.get(3)).toContain('Heaviest')
  expect(a.bestVolume).toBe(850)
  expect(a.heavy).toBe(60)
  expect(records([third]).badges.get(3)).toContain('Session volume')
  expect(records([s, second]).heavy).toBe(50)
})
test('clock, sleep, date boundaries', () => {
  expect(sleepHours(0, 27000000)).toBe(7.5)
  expect(clock(3661)).toBe('01:01:01')
  expect(shift('2024-03-01', -1)).toBe('2024-02-29')
  expect(week('2026-01-04')).toBe('2025-12-29')
  expect(week('2026-01-04', true)).toBe('2026-01-04')
  expect(since('1W', '2026-01-04')).toBe('2025-12-29')
})
test('local water interval and program weekdays', () => {
  expect(
    scheduleInputs({ type: 'water', time: '08:30', end_time: '12:30', interval_hours: 2 }, []),
  ).toHaveLength(3)
  expect(scheduleInputs({ type: 'workout', time: '09:00' }, [0, 3])).toMatchObject([
    { weekday: 1 },
    { weekday: 4 },
  ])
})
````

## tests/setup.ts

````typescript
// Run production SQL unchanged against an isolated SQLite database for each suite.
jest.mock('expo-sqlite', () => ({
  openDatabaseSync: () => {
    const { DatabaseSync } = require('node:sqlite')
    const d = new DatabaseSync(':memory:')
    return {
      execSync: (sql: string) => d.exec(sql),
      getFirstSync: (sql: string, args: unknown[] = []) => d.prepare(sql).get(...args),
      getAllSync: (sql: string, args: unknown[] = []) => d.prepare(sql).all(...args),
      runSync: (sql: string, args: unknown[] = []) => {
        const r = d.prepare(sql).run(...args)
        return { ...r, lastInsertRowId: r.lastInsertRowid }
      },
      withTransactionSync: (fn: () => void) => {
        d.exec('BEGIN')
        try {
          fn()
          d.exec('COMMIT')
        } catch (e) {
          d.exec('ROLLBACK')
          throw e
        }
      },
    }
  },
}))
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  SchedulableTriggerInputTypes: { DAILY: 'daily', WEEKLY: 'weekly', DATE: 'date' },
}))
jest.mock('expo-document-picker', () => ({}))
jest.mock('expo-sharing', () => ({}))
jest.mock('expo-file-system', () => ({}))

jest.mock('../src/icons', () => new Proxy({}, { get: () => require('react-native').View }))
````
