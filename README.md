<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img alt="Dominium design system: pure black and white, proportions from the golden ratio" src="assets/banner-light.png">
</picture>

<p align="center">
  <b>Black. White. φ.</b><br>
  The visual style and app principles behind the Dominium family of apps,<br>
  packaged so any new app (web, Android, iOS) looks like it belongs.
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-0D0D0D?style=flat-square"></a>
  <a href="fonts/README.md"><img alt="Fonts: SIL OFL 1.1" src="https://img.shields.io/badge/fonts-OFL_1.1-525252?style=flat-square"></a>
  <img alt="Platforms: Web, Android, iOS" src="https://img.shields.io/badge/platforms-web_·_android_·_ios-737373?style=flat-square">
  <img alt="Hues: one" src="https://img.shields.io/badge/hues-1_(red)-EF4444?style=flat-square">
</p>

---

## The whole system in four rules

| | Rule | In practice |
|:-:|---|---|
| ◐ | **No hue.** Black, white and the greys in between. | Red `#EF4444` exists only for danger and recording. |
| φ | **Every size comes from the golden ratio.** | Spacing and radii are Fibonacci numbers, type grows by `φ^(1/4)`, text line height is `1.618`. |
| 𝔇 | **One blackletter word.** | UnifrakturCook for the app name, Inter for everything else. |
| ⌘ | **Tokens, never literals.** | No hard-coded color or size. Always check light *and* dark. |

```text
spacing   3 · 5 · 8 · 13 · 21 · 34 · 55 · 89 · 144 · 233 · 377
radii     5 (small) · 13 (buttons, fields) · 21 (cards) · 34 (blocks) · pill
type      0.618 · 0.786 · 0.887 · 1 · 1.128 · 1.272 · 1.435 · 1.618 · 2.058 · 2.618 · 4.236 rem
layout    columns 1 : 1.618 · sidebar 233 px · icon 34 in a 55 target
```

## Quick start

<details open>
<summary><b>Web</b></summary>

```html
<link rel="stylesheet" href="tokens/tokens.css">
```

```css
@font-face { font-family: 'Inter'; src: url('fonts/inter_variable.ttf') format('truetype'); font-weight: 100 900; font-display: swap; }
@font-face { font-family: 'UnifrakturCook'; src: url('fonts/UnifrakturCook-Bold.ttf') format('truetype'); font-weight: 700; font-display: swap; }

body   { background: var(--d-bg); color: var(--d-fg); font: var(--d-text-sm)/var(--d-leading-body) var(--d-font-sans); }
.brand { font: 700 var(--d-text-5xl)/var(--d-leading-display) var(--d-font-display); }
.card  { background: var(--d-card-bg); border: 1px solid var(--d-card-border); border-radius: var(--d-radius-2xl); padding: var(--d-space-5); }
.btn   { background: var(--d-accent-bg); color: var(--d-accent-fg); border-radius: var(--d-radius-lg); height: 55px; }
```

Dark mode follows the system. Put `.dark` or `.light` on `<html>` to force one.
</details>

<details>
<summary><b>Android · Jetpack Compose</b></summary>

1. Copy `tokens/android/*.kt` into your `ui/theme` package, then fix the `package` line and the `R` import.
2. Copy the fonts to `res/font/` as `inter_variable.ttf` and `unifrakturcook_bold.ttf`.
3. Wrap your app:

```kotlin
AppTheme {
    Text("Kalendar", style = BrandTitle)
    Spacer(Modifier.height(Dimens.s5))
    Button(onClick = { }, shape = MaterialTheme.shapes.small) { Text("Save") }
}
```

Dynamic color stays off: the Dominium palette replaces the wallpaper colors. For views and widgets, use `tokens/android-xml/` (into `values/` and `values-night/`).
</details>

<details>
<summary><b>iOS · SwiftUI</b></summary>

Add `tokens/ios/DominiumTokens.swift` and both fonts to the target (list them under `UIAppFonts`).

```swift
VStack(spacing: Dominium.Space.s5) {
    Text("Kalendar").font(Dominium.Font.brand())
    Text("Hello").font(Dominium.Font.sans(size: Dominium.TextSize.body))
        .foregroundStyle(DominiumColor.mutedFg)
}
.padding(Dominium.Space.s5)
.background(DominiumColor.cardBg, in: RoundedRectangle(cornerRadius: Dominium.Radius.xl2))
```
</details>

## What is inside

```text
tokens/            the source of truth, and a port for each platform
├── tokens.css     --d-* custom properties, auto dark mode, reduced motion
├── tokens.ts      the same as typed objects, plus PHI and goldenRem()
├── android/       Compose: Color.kt, Dimens.kt, Theme.kt (Material 3)
├── android-xml/   colors.xml for light and night (views, widgets)
└── ios/           DominiumTokens.swift (SwiftUI)
docs/
├── principles.md      palette, golden ratio, type, dark mode, motion, ship checklist
└── app-principles.md  release notes, in-app updates, 5 languages, signing, privacy, a11y
fonts/             UnifrakturCook Bold + Inter variable (OFL), with snippets per platform
icons/             launcher icon guidelines and a complete Android adaptive icon set
preview/           index.html: every token on one page, light and dark
scripts/           make-banner.py, which renders the banner above from the real fonts
```

**See it:** open [`preview/index.html`](preview/index.html) in a browser and flip the theme.
**Name map across platforms:** [`tokens/README.md`](tokens/README.md).

## Also part of the family: how apps behave

The look is half of it. [`docs/app-principles.md`](docs/app-principles.md) sets what every Dominium app does:

- **Private by default.** No analytics, no ads, no accounts, no tracking. Data stays on the device.
- **Offline first.** Network is an optional extra that never blocks a screen.
- **Five languages.** English, French, German, Italian, Spanish, with a per-app language switch.
- **Signed with one key, forever.** Updates install over the previous version and keep your data.
- **Opt-in self-update** from GitHub releases, with release notes written for users.
- **Accessible.** 48 dp targets, 4.5:1 contrast, 200 % font scale, TalkBack tested.

## Before you ship a screen

- [ ] Tokens only: no hard-coded color, size or radius
- [ ] Looked at in light **and** dark
- [ ] Red used only for danger or recording
- [ ] UnifrakturCook only on the brand title
- [ ] Reduced motion and 200 % font scale tested

The full checklist is in [`docs/principles.md`](docs/principles.md#6-checklist-before-shipping-a-screen).

<details>
<summary><b>Legacy tokens to avoid</b></summary>

`tokens.ts` and `tokens.css` come from the original Dominium project and still carry a few entries so its code keeps compiling. They are marked `@deprecated` or `legacy` in the sources: the `primary` ramp (not monotonic, use `neutral`), the `extended` hues and `success` / `warning` (they break the no-hue rule), and the 4 px Tailwind `spacing` (use the Fibonacci scale).
</details>

## En français

Ce dépôt décrit le style visuel « Dominium » : noir et blanc pur (sans teinte, le rouge est réservé au danger et à l'enregistrement), des proportions tirées du nombre d'or (espacements de Fibonacci 3 5 8 13 21 34 55 89 144 233, rayons 5 / 13 / 21 / 34, typographie 1rem × φ^(n/4), interlignage φ), un titre de marque en UnifrakturCook et tout le reste en Inter. Il fixe aussi les principes communs aux applications : notes de version, mise à jour intégrée facultative, cinq langues, APK signés avec une clé stable, aucune télémétrie, fonctionnement hors ligne, accessibilité. Jetons pour le web, Android et iOS, polices, icônes et page d'aperçu fournis.

## License

Code and docs: [MIT](LICENSE). Fonts: SIL Open Font License 1.1, see [`fonts/README.md`](fonts/README.md).
