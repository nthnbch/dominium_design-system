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

## Settings page

Every app has the same settings page, so knowing one is knowing them all. Reference: Picturium, Kalendium, Recordium and Dominium. Parts: `tokens/android/SettingsCards.kt` (Compose), `.d-settings` (web).

**Access**: a gear at the **top right of the home screen**, always the last button of the bar, the same in every app: 24 dp icon, 55 dp target, `onSurfaceVariant`. Never a bottom tab nor a menu entry.

**Layout**

- **Title** in DominiumFraktur, 34 sp, with a back arrow.
- One scrolling column, 21 side margins, 34 at the bottom. No sub-pages for a simple choice.
- Settings are grouped in **titled cards**: title 14 sp Medium, muted, sentence case (no capitals), 34 above and 8 below, indented by 21. Card: `surface`, 1 px `border`, radius 21, 8 vertical padding.
- No divider between rows and no icon in front of them: the words are enough.

**Rows** (at least 55 high, 21 side padding). Name 16 sp on 21, muted line 13 sp on 18. `SettingsCards.kt` sets every size, shape and border itself, so the page does not depend on the app's theme: use it as it is, never a private copy of a row.

| Row | Use | Compose |
|---|---|---|
| Switch | On / off. The **whole row** is the switch | `SettingsToggle` |
| Link | Opens a page, a dialog or a site: chevron at the end. A web address is shown without `https://` | `SettingsNav` |
| Action | Acts at once: no chevron. Red text only when it ends or erases something ("Sign out") | `SettingsNav(arrow = false, danger = ...)` |
| Choice | One among a few: its **name above**, every option visible as pill chips, never a menu | `SettingsChoice` |
| Information | A name and a muted line | `SettingsInfo`, `SettingsNote` |
| Button | Under a status or a field, radius 13. Outlined; filled only when it is the next thing to do ("Download and install") | `SettingsButton` |
| Progress | Under the status, in place of the button | `SettingsProgress` |

**Order and words**, the same everywhere. Leave out what the app does not have.

1. **Appearance**: Theme (System, Light, Dark), then Language (System first).
2. **What is specific to the app**, one card per subject.
3. **Security and privacy**: "Lock the app", then "What leaves the app", which opens the full explanation.
4. **Storage**.
5. **Account**: who is signed in and where, then "Sign out" in red, which asks for confirmation. Nowhere else in the app.
6. **Updates**: "Version X" with its status and "Check for updates", "Automatic check", "What's new", "Source code" with the repository address. No "Download the latest version" link: the app updates itself.

**Texts**: the muted line is **one short sentence, two lines at most**, without a full stop, and only when the name is not enough. It says what the setting does, not how. No tips, no "off by default", no card of explanations: details go into the dialog of "What leaves the app". A status is shown only when there is something to say (no "0 waiting").

**Accessibility**: group titles are headings; each row is one single item for a screen reader; a disabled switch says why in its muted line; checked at 200% text.

## Home bar and lock screen

- **Home bar**: the app name in DominiumFraktur, 34 sp, on the left, the settings gear on the right. A calendar may show the month instead of its name; the name is then on the sign-in and lock screens.
- **Lock screen**: the app name in DominiumFraktur, 34 sp, and the "Unlock" button. No padlock and no logo.

## In-app update (opt-in, GitHub releases)

Apps are distributed as signed APKs on GitHub, so they update themselves from the **latest release**. The reference implementation is the Kalendium app (`data/Updater.kt` and its settings screen). The pattern:

1. **Source of truth:** `HEAD https://github.com/<owner>/<repo>/releases/latest` without following redirects: `Location` ends in `/releases/tag/v<version>`. The APK is `/releases/download/v<version>/<App>-<version>.apk`, so every release must name its file that way. Do not use `api.github.com` without a token: it allows 60 requests an hour for a whole home network, then answers 403. A private repository needs the API and a token (Picturium). Any failure returns "unknown", never an error dialog.
2. **Version compare:** split on `.` and `-`, compare numerically part by part against `BuildConfig.VERSION_NAME`.
3. **Manual check:** in the Updates card of the settings, "Check for updates" moves through states `Idle -> Checking -> UpToDate | Available(version) | Failed`. When `Available`, the same button becomes "Download and install" and shows "Version X available".
4. **Download:** stream the APK into `cacheDir/updates/` (old files wiped first) with OkHttp (120 s call timeout).
5. **Install:** Android never allows a silent install. If `canRequestPackageInstalls()` is false, send the user to `ACTION_MANAGE_UNKNOWN_APP_SOURCES` for the app; otherwise open the APK through a `FileProvider` (`<applicationId>.updates`, `cache-path` `updates/`) with `ACTION_VIEW` and MIME `application/vnd.android.package-archive`. Manifest needs `INTERNET` and `REQUEST_INSTALL_PACKAGES`.
6. **Background check (optional):** a daily `WorkManager` periodic job (network required) that, only if the user enabled the setting, notifies **once per version** (`lastUpdateNotified`, remembered only once the notification was really shown) on a **default-importance** channel, so it makes a sound. Use a new channel id when raising it: Android never lets an app raise an existing one. Tapping opens the settings **on the install button**. Turning the setting on asks for `POST_NOTIFICATIONS` on Android 13+. An app without `WorkManager` can use a plain `JobService` (Recordium, `UpdateJob.kt`). A private repository answers 404 without a token: no notification is possible then.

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
