package com.example.app.ui.theme

import androidx.compose.ui.unit.dp

/**
 * Spacing and sizing follow the Fibonacci sequence: each step is ~1.618 (the golden ratio, φ)
 * times the previous one, so every size relates harmoniously to its neighbours.
 */
object Dimens {
    val s1 = 3.dp
    val s2 = 5.dp
    val s3 = 8.dp
    val s4 = 13.dp
    val s5 = 21.dp
    val s6 = 34.dp
    val s7 = 55.dp
    val s8 = 89.dp
    val s9 = 144.dp
    val s10 = 233.dp

    /** Radii: 5 (small), 13 (buttons, fields), 21 (cards), 34 (large blocks). */
    val radiusSm = s2
    val radiusMd = s4
    val radiusLg = s5
    val radiusXl = s6

    /** Icon glyph size and its touch target (34 × φ ≈ 55, above the 48 dp minimum). */
    val icon = s6
    val iconTarget = s7

    /** Main action button (e.g. record) and its glyph. */
    val fabMain = s8
    val fabMainIcon = s7

    /** Side menu / navigation drawer width on large screens. */
    val sidebar = s10
}
