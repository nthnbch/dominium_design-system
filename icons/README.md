# Icons

- [`ui/dominium-icons.svg`](ui/dominium-icons.svg): interface icons. 24 grid, 2 px padding, stroke 1.618 (φ), round caps and joins, no fill. Shown at 21 (inline) or 34 (toolbars). Include the sprite once at the top of `<body>`, then `<svg class="d-icon" aria-hidden="true"><use href="#i-calendar"/></svg>`.
- [`android/`](android): an "F" launcher set (Recordium, when it was FossRec), kept as a reference of the adaptive-icon structure.

**App icons are generated**, not drawn: one DominiumFraktur letter, white on black or black on white. See [`../brand/README.md`](../brand/README.md) and run `npm run icon -- <letter>`.
