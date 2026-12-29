# Brand: the app-icon monogram

Every Dominium app is identified by **one DominiumFraktur letter**, white on black (default) or black on white. Nothing else: no second letter, no pictogram, no gradient, no colour.

## Geometry (all from φ)

| Rule | Value |
|---|---|
| Glyph box on a full tile (iOS, store, favicon, legacy PNG) | longest side of the glyph = **1/φ = 61.8 %** of the tile, centred on its bounding box |
| Glyph box on an Android adaptive layer (108 dp) | 72 dp visible × 1/φ = **44.5 dp** (41.2 % of the layer), inside the 66 dp safe zone |
| Maskable PWA icon | same ratio as adaptive (41.2 %), background to the edge |
| Rounded-square corner | **1/φ³ = 23.6 %** of the side |
| Colours | ink `#000000`, paper `#FFFFFF` |

## Files

- `glyphs.json`: outlines of A–Z, a–z, 0–9 and `&` extracted from `fonts/DominiumFraktur-Bold.ttf` (`npm run build`). Icons are real vector paths, so no font is needed on the device.
- `icon-core.mjs`: the engine (pure functions) shared by the CLI and the docs site.
- `dominium/`: the design system's own "S" icon (D belongs to the Dominium app).

## Generate an icon set

```sh
npm run icon -- K                          # white K on black, into out/icons/K-dark
npm run icon -- k --variant light          # black lowercase k on white
npm run icon -- R --out ../recordium/icon    # custom output folder
```

Output:

```
android/res/mipmap-anydpi-v26/ic_launcher.xml, ic_launcher_round.xml   (adaptive icon)
android/res/drawable/ic_launcher_foreground.xml, ic_launcher_monochrome.xml (vector glyph)
android/res/values/ic_launcher_background.xml                        (background colour)
android/res/mipmap-{m,h,xh,xxh,xxxh}dpi/ic_launcher.png, ic_launcher_round.png
android/play-store-512.png
ios/AppIcon-1024.png                     (square, opaque, no pre-rounded corners)
web/favicon.svg (follows light/dark), favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png, maskable-512.png, manifest-icons.json
svg/icon-rounded.svg, icon-square.svg, icon-circle.svg, icon-maskable.svg
```

Copy `android/res/*` into `app/src/main/res/`. Or use the live builder on the docs site (`site/marque.html#generateur`).

## Rules

- Pick a letter that evokes the app (K Kalendium, R Recordium). If two apps share an initial, one takes the lowercase or the other variant.
- Keep one variant per app, forever (users find apps by shape and contrast).
- Check on a light wallpaper, a dark wallpaper and in themed (monochrome) mode.
