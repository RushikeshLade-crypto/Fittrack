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
