# App principles

Shared rules for every app of the family. Examples are Android first; the ideas apply anywhere.

## Release notes format

One GitHub release per version, tag `vX.Y`, title and body like this:

```markdown
## AppName 3.4

### New
- **Short feature name**: one sentence saying what the user gets.
- **Another change**: ...

### Updating
Signed with the same release key as 3.3: installs over it normally, your data is kept.

> Legal or safety note when relevant (for example the consent warning of a recorder app).
```

Rules: user-facing wording (no commit hashes), bold lead-in per bullet, always state the signing/upgrade path, one quoted legal note if the app needs one, attach the signed APK named `AppName-X.Y.apk`. If a feature uses a permission, say so plainly (for example "the only use of the internet permission").

## In-app update (opt-in, GitHub releases)

Apps are distributed as signed APKs on GitHub, so they update themselves from the **latest release**. The reference implementation is the Kalendium app (`data/Updater.kt` and its settings screen). The pattern:

1. **Source of truth:** `GET https://api.github.com/repos/<owner>/<repo>/releases/latest` (header `Accept: application/vnd.github+json`). Read `tag_name` (strip the leading `v`) and the first asset whose name ends in `.apk` (`browser_download_url`). Any failure returns "unknown", never an error dialog.
2. **Version compare:** split on `.` and `-`, compare numerically part by part against `BuildConfig.VERSION_NAME`.
3. **Manual check:** a settings row "Check for updates" moves through states `Idle -> Checking -> UpToDate | Available(version) | Failed`. When `Available`, the same row becomes "Download and install" and shows "Version X available".
4. **Download:** stream the APK into `cacheDir/updates/` (old files wiped first) with OkHttp (120 s call timeout).
5. **Install:** Android never allows a silent install. If `canRequestPackageInstalls()` is false, send the user to `ACTION_MANAGE_UNKNOWN_APP_SOURCES` for the app; otherwise open the APK through a `FileProvider` (`<applicationId>.updates`, `cache-path` `updates/`) with `ACTION_VIEW` and MIME `application/vnd.android.package-archive`. Manifest needs `INTERNET` and `REQUEST_INSTALL_PACKAGES`.
6. **Background check (optional):** a daily `WorkManager` periodic job (network required) that, only if the user enabled the setting, notifies **once per version** (`lastUpdateNotified`) on a low-importance "updates" channel; tapping opens settings. Needs `POST_NOTIFICATIONS` on Android 13+.

Principles:

- **Opt-in.** The automatic check is a setting that is **off by default**. No request leaves the device otherwise.
- Nothing about the user or their data is ever sent (only a plain GET to GitHub).
- Same signing key as the installed app, or Android refuses the update.

Recommended UX on top of the Kalendium baseline (apps should converge on this):

- A **banner** at the top of the home screen when a newer version exists ("Version X available", Update / Later), dismissible per version.
- **Release notes** (the release `body` field of the API response) shown in the update dialog before downloading.
- A **determinate progress bar** during download (use `Content-Length` of the response; indeterminate if absent), with cancel.
- A mere "open release page" fallback for builds that must not request the install permission (the Recordium 3.3 variant did only that).

Kalendium itself shows a status line ("Checking...", "Downloading...") rather than a progress bar and does not display release notes yet.

## Languages

- Five languages: **English (default), French, German, Italian, Spanish**.
- Android: `res/values/strings.xml` (English) plus `values-fr`, `values-de`, `values-it`, `values-es`. Every string key exists in all five; no hard-coded UI text; use plurals and positional placeholders (`%1$s`).
- Follow the system language by default and offer a **per-app language switch** in settings (`AppCompatDelegate.setApplicationLocales` / `LocaleManager`, with `res/xml/locales_config.xml` and `android:localeConfig` on Android 13+).
- Release notes and README may stay English (plus French for the author's audience).

## Signing and distribution

- Release APKs are signed with **one stable key**, forever. Losing it or changing it breaks upgrades.
- Signing config reads a **git-ignored `keystore.properties`** (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`); never commit the keystore, its passwords or that file. Keep an offline backup of the keystore.
- Build with `./gradlew assembleRelease`, verify with `apksigner verify --print-certs`, publish with `gh release create vX.Y AppName-X.Y.apk --notes-file notes.md`.
- Bump `versionCode` (integer, always up) and `versionName` together.

## Privacy first

- **No analytics, no ads, no tracking, no crash-reporting SDK, no accounts.**
- Request the fewest permissions; explain each in settings or the README. The internet permission, if present, exists only for the opt-in update check (or an explicitly user-configured sync).
- Data stays on the device; backup/export is user-initiated.

## Offline first

The app is fully usable with no network. Network is an optional extra that fails silently and never blocks a screen. No required sign-in, no remote config, no remote fonts (bundle them).

## Accessibility

- Touch targets at least 48 dp; content descriptions on icon-only buttons; meaningful reading order.
- Contrast at least 4.5:1 (see principles); information is never conveyed by color alone (red states also have text or an icon).
- Respect system font size (use `sp`) and reduced motion; test at 200% font scale.
- Test with TalkBack, in light and dark.
