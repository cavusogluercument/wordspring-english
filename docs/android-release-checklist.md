# WordSpring V2 Android release gates

## Verified baseline
- Commit `2d78896c5e7feb4049ecdc3cfc54833bec0a032b`: learning engine, smoke and Android debug CI passed.
- Debug artifact: https://github.com/cavusogluercument/wordspring-english/actions/runs/51868786195/artifacts/17880559381
- Package ID: `com.wordspring.english`; retain for upgrades.

## Dependency security (open)
The Android CI log for run 51868309601 reported one high-severity npm advisory. Identify package, advisory ID, affected versions, dependency path and whether it is build-only or shipped. In a clean checkout reproduce the Capacitor install, then run `npm audit --json` and `npm audit --omit=dev --json`. Review remediation and pin tested compatible versions with a lockfile; do not blindly run `npm audit fix --force`. Re-run CI and record residual risk. No vulnerability resolution is claimed yet.

## Generated Android project (open)
Manifest and Gradle files were not found at their standard repository paths. Inspect generated project after Capacitor sync: package ID, versionCode (greater than prior published version), versionName 2.0.0, target SDK against current Play requirements, min SDK, exported components, microphone permission and runtime consent, cleartext policy, backup rules and native bridge. Verify packaged assets include all scripts and data. Test offline and upgrade without losing local progress.

## Release signing and Play (open)
Build release AAB only after device and security gates pass. Use an owner-controlled upload key, protected CI secrets, never commit keys or passwords. Verify signing, Play Console internal testing, data safety and privacy declarations based on actual data flows, content rights, store listing, accessibility and screenshots. Do not merge or tag stable until gates are verified. Debug APK is not a production release.

## Security remediation evidence (2026-12-26)
Isolated audit run 51872836794 passed with tar 8.0.2 override and Capacitor 7: zero npm advisories; CLI version, Android add and sync passed on a minimal fixture. Evidence: https://github.com/cavusogluercument/wordspring-english/actions/runs/51872836794/artifacts/17881229374 . Previous tar 8.0.0 failed due to GHSA-7c32-79xj-j3jp. Production Android workflow still needs the same override and a fresh full APK build; no claim that the existing APK has been remediated. Major-version override requires full regression testing.

## Verified V2.0.0 debug candidate
Commit b967629ace69d4c6a20a6afea42d929a9cc015ab: learning engine, smoke and Android build all passed. Run 51873389576 reports zero npm advisories, package com.wordspring.english, versionName 2.0.0, versionCode 20000, minSdk 23, target/compile SDK 35. Packaged permissions: INTERNET and com.wordspring.english.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION. APK: https://github.com/cavusogluercument/wordspring-english/actions/runs/51873389576/artifacts/17882119586 . Metadata: https://github.com/cavusogluercument/wordspring-english/actions/runs/51873389576/artifacts/17882986698 . This supersedes the earlier pending build checks, not physical device or production signing checks. Verify current Play target SDK policy before publishing.
