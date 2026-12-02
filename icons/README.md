# App icons

## Design

The launcher icon follows the palette: a simple black-and-white glyph, no gradient, no hue (red only if the app is about recording). One bold shape, readable at 48 px.

Android uses an **adaptive icon** with three layers (see `android/mipmap-anydpi-v26/ic_launcher.xml`):

- **background**: flat color layer (`ic_launcher_background`),
- **foreground**: the glyph (`ic_launcher_foreground`),
- **monochrome**: single-color glyph for Android 13+ themed icons (`ic_launcher_monochrome`).

Layers are 108 dp squares (432 px at xxxhdpi); keep the glyph inside the central **66 dp (264 px at xxxhdpi) safe zone** because the outer part is masked or animated. Legacy `ic_launcher.png` / `ic_launcher_round.png` cover pre-26 devices.

## Sizes provided (`android/`)

| Density | Legacy icon | Layers |
|---|---|---|
| mdpi | 48 px | 108 px |
| hdpi | 72 px | 162 px |
| xhdpi | 96 px | 216 px |
| xxhdpi | 144 px | 324 px |
| xxxhdpi | 192 px | 432 px |

The files are the current FossRec launcher set, an example to start from; replace the glyph and keep the structure. Copy the `mipmap-*` folders into `app/src/main/res/` and point the manifest at `@mipmap/ic_launcher` and `@mipmap/ic_launcher_round`.

## Store / web icons

- **512 x 512 px** PNG for stores and GitHub social preview, with the adaptive safe zone in mind.
- **Maskable** web icon (PWA manifest `"purpose": "maskable"`): 512 x 512 with the glyph inside the central 80% circle (about 410 px); also ship a plain `"purpose": "any"` version.
- iOS: single 1024 x 1024 PNG, no transparency, no pre-rounded corners.
- Always check on a light and a dark wallpaper, and in themed (monochrome) mode.
