# WordSpring 2.0.0 — physical device acceptance

Candidate APK: https://github.com/cavusogluercument/wordspring-english/actions/runs/51873389576/artifacts/17882119586

Record device model, Android version, APK version, date, tester, result and evidence for every case. All cases initially NOT RUN.

| ID | Test | Expected | Status |
|---|---|---|---|
| D01 | Fresh install and launch | Home opens without crash | NOT RUN |
| D02 | Open each grouped navigation item | Correct content, no clipped controls | NOT RUN |
| D03 | Vocabulary, dictionary, visual memory | Correct answers and feedback | NOT RUN |
| D04 | Complete exam and reopen | Score and history persist | NOT RUN |
| D05 | Pomodoro complete, background and resume | Correct timer and single session record | NOT RUN |
| D06 | TTS US/GB and stop | Audible speech and cancellation | NOT RUN |
| D07 | Recognition success, cancel, unavailable provider | Correct result or clear recoverable error | NOT RUN |
| D08 | Airplane mode after initial load | Local learning works; unavailable network services handled | NOT RUN |
| D09 | Backup/export and restore test data | Expected records restored without duplication | NOT RUN |
| D10 | Rotate screen, large font, back navigation | Usable controls and no crash | NOT RUN |
| D11 | Upgrade from previous compatible debug APK | Existing learning data retained | NOT RUN |
| D12 | Inspect system permissions and app info | Version 2.0.0, expected permissions | NOT RUN |

Use disposable test data. Do not uninstall a real user's app without backing up their data. Debug signing may differ between CI builds, so upgrade compatibility is not guaranteed. Test on at least one supported physical Android device; additional older and newer devices recommended. Production signing, current Play target API compliance and privacy review are separate release gates.
