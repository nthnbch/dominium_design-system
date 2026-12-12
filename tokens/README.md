# Tokens

`tokens.css` and `tokens.ts` are the source of truth. The platform files are hand-ported from them: when a value changes, update every file in the table.

| File | Platform | How to use |
|---|---|---|
| `tokens.css` | Web, PWA, Electron, Tauri, browser extensions | `@import` it, then use `var(--d-*)`. Dark mode follows `prefers-color-scheme`; force it with `.light` / `.dark` on `<html>` (`.dark` also works on a subtree). |
| `tokens.ts` | React, React Native, Tailwind, build scripts | `import { tokens, PHI, goldenRem } from './tokens'`. React Native: `tokens.native.*` (plain numbers). |
| `android/Color.kt`, `Dimens.kt`, `Theme.kt` | Jetpack Compose (Material 3) | Copy into your `ui/theme` package, fix the `package` line and the `R` import, wrap the app in `AppTheme { }`. |
| `android-xml/colors.xml`, `colors-night.xml` | Android views, app widgets | Copy to `res/values/colors.xml` and `res/values-night/colors.xml` (same file name in both folders). |
| `ios/DominiumTokens.swift` | SwiftUI (iOS 15+, macOS 12+) | Drop into the target. `DominiumColor.bg`, `Dominium.Space.s5`, `Dominium.Font.brand()`... Light / dark colors follow the system. |

## Naming at a glance

| Role | CSS | TS | Compose | SwiftUI |
|---|---|---|---|---|
| Page background | `--d-bg` | `colors.neutral[50]` | `colorScheme.background` | `DominiumColor.bg` |
| Text | `--d-fg` | `colors.neutral[900]` | `colorScheme.onBackground` | `DominiumColor.fg` |
| Muted text | `--d-muted-fg` | `colors.neutral[500]` | `colorScheme.onSurfaceVariant` | `DominiumColor.mutedFg` |
| Card | `--d-card-bg` | `colors.neutral[0]` | `colorScheme.surfaceContainer` | `DominiumColor.cardBg` |
| Primary button | `--d-accent-bg` / `--d-accent-fg` | | `colorScheme.primary` / `onPrimary` | `DominiumColor.accentBg` / `accentFg` |
| Danger | `--d-danger` / `--d-on-danger` | `colors.semantic.danger` | `colorScheme.error` | `DominiumColor.danger` |
| Spacing 21 | `--d-space-5` | `spacingGolden.f21`, `native.spacing[5]` | `Dimens.s5` | `Dominium.Space.s5` |
| Card radius 21 | `--d-radius-2xl` | `radius['2xl']` | `MaterialTheme.shapes.medium` | `Dominium.Radius.xl2` |

The CSS spacing keys skip numbers on purpose (`1 2 3 4 5 6 8 10 12 16 20`), so the key grows roughly like the value.

## Legacy entries

Kept so existing Dominium code keeps compiling, marked `@deprecated` or `legacy` in the sources. Do not use them in a new app:

- the `primary` ramp (not monotonic: 600 is darker than 800), use `neutral`;
- the `extended` hues (violet, orange, emerald, pink, teal) and `success` / `warning`: they break the black & white rule;
- the 4 px Tailwind `spacing` scale, use the Fibonacci one.
