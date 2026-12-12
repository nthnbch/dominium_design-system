package com.example.app.ui.theme

import androidx.compose.ui.graphics.Color

/**
 * Dominium design system palette: pure black & white greys (no hue), with red reserved for
 * destructive / recording states. Values mirror the `--d-*` tokens of `tokens/tokens.css`.
 */
object DominiumColors {
    val neutral0 = Color(0xFFFFFFFF)
    val neutral50 = Color(0xFFFAFAFA)
    val neutral100 = Color(0xFFF4F4F4)
    val neutral200 = Color(0xFFE5E5E5)
    val neutral300 = Color(0xFFD4D4D4)
    val neutral400 = Color(0xFFA3A3A3)
    val neutral500 = Color(0xFF737373)
    val neutral600 = Color(0xFF525252)
    val neutral700 = Color(0xFF2E2E2E)
    val neutral800 = Color(0xFF1A1A1A)
    val neutral900 = Color(0xFF0D0D0D)
    val neutral1000 = Color(0xFF000000)

    /** Near-black used for primary actions in light mode (`--d-primary-700`). */
    val primary700 = Color(0xFF0A0A0A)

    val darkBg = Color(0xFF0A0A0A)
    val darkFg = Color(0xFFF5F5F5)
    val darkCard = Color(0xFF141414)
    val darkBorder = Color(0xFF2E2E2E)
    val darkInputBorder = Color(0xFF404040)
    val darkMuted = Color(0xFFA3A3A3)

    val danger = Color(0xFFEF4444)
    val dangerLight = Color(0xFFFEE2E2)
    val dangerDark = Color(0xFF7F1D1D)
}
