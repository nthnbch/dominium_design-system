// Dominium design system tokens for SwiftUI (iOS 15+, macOS 12+).
// Hand-ported from tokens/tokens.css: keep both in sync.
//
// Fonts: add inter_variable.ttf and UnifrakturCook-Bold.ttf to the target and list them
// under UIAppFonts in Info.plist (see fonts/README.md).

import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

// MARK: - Colors

public enum DominiumColor {
    // Pure grey ramp, zero hue
    public static let neutral0    = Color(hex: 0xFFFFFF)
    public static let neutral50   = Color(hex: 0xFAFAFA)
    public static let neutral100  = Color(hex: 0xF4F4F4)
    public static let neutral200  = Color(hex: 0xE5E5E5)
    public static let neutral300  = Color(hex: 0xD4D4D4)
    public static let neutral400  = Color(hex: 0xA3A3A3)
    public static let neutral500  = Color(hex: 0x737373)
    public static let neutral600  = Color(hex: 0x525252)
    public static let neutral700  = Color(hex: 0x2E2E2E)
    public static let neutral800  = Color(hex: 0x1A1A1A)
    public static let neutral900  = Color(hex: 0x0D0D0D)
    public static let neutral1000 = Color(hex: 0x000000)

    /// The only hue: danger, destructive actions, recording / live.
    public static let danger      = Color(hex: 0xEF4444)
    public static let dangerLight = Color(hex: 0xFEE2E2)
    public static let dangerDark  = Color(hex: 0x7F1D1D)
    public static let onDanger    = Color(hex: 0xFFFFFF)

    // Semantic roles, light / dark (same names as the --d-* CSS variables)
    public static let bg          = Color(light: 0xFAFAFA, dark: 0x0A0A0A)
    public static let fg          = Color(light: 0x0D0D0D, dark: 0xF5F5F5)
    public static let cardBg      = Color(light: 0xFFFFFF, dark: 0x141414)
    public static let cardBorder  = Color(light: 0xE5E5E5, dark: 0x2E2E2E)
    public static let border      = Color(light: 0xE5E5E5, dark: 0x2E2E2E)
    public static let inputBg     = Color(light: 0xFAFAFA, dark: 0x0A0A0A)
    public static let inputBorder = Color(light: 0xD4D4D4, dark: 0x404040)
    public static let mutedFg     = Color(light: 0x737373, dark: 0xA3A3A3)
    public static let subtleBg    = Color(light: 0xF4F4F4, dark: 0x141414)
    /// Primary actions invert: black on light, near-white on dark.
    public static let accentBg    = Color(light: 0x0D0D0D, dark: 0xF5F5F5)
    public static let accentFg    = Color(light: 0xFFFFFF, dark: 0x0A0A0A)
}

// MARK: - Golden ratio, spacing, radii

public enum Dominium {
    public static let phi: CGFloat = 1.618033988749895

    /// Fibonacci spacing, same keys as --d-space-*.
    public enum Space {
        public static let s1: CGFloat = 3
        public static let s2: CGFloat = 5
        public static let s3: CGFloat = 8
        public static let s4: CGFloat = 13
        public static let s5: CGFloat = 21
        public static let s6: CGFloat = 34
        public static let s8: CGFloat = 55
        public static let s10: CGFloat = 89
        public static let s12: CGFloat = 144
        public static let s16: CGFloat = 233
        public static let s20: CGFloat = 377
    }

    public enum Radius {
        public static let sm: CGFloat = 5     // small
        public static let lg: CGFloat = 13    // buttons, fields
        public static let xl2: CGFloat = 21   // cards
        public static let xl3: CGFloat = 34   // large blocks
        public static let full: CGFloat = 9999
    }

    /// Type scale: 16 pt × φ^(n/4).
    public enum TextSize {
        public static func golden(_ step: Int) -> CGFloat { 16 * pow(phi, CGFloat(step) / 4) }
        public static let caption: CGFloat = 12.6   // n = -2
        public static let body: CGFloat = 14.2      // n = -1
        public static let base: CGFloat = 16        // n = 0
        public static let card: CGFloat = 20.4      // n = 2, √φ
        public static let section: CGFloat = 25.9   // n = 4, φ
        public static let hero: CGFloat = 41.9      // n = 8, φ²
    }

    public enum Font {
        /// Brand title only (the app name). Never for buttons, labels or body.
        public static func brand(size: CGFloat = 34) -> SwiftUI.Font {
            .custom("UnifrakturCook-Bold", size: size)
        }
        /// Everything else. Weights 400-800.
        public static func sans(size: CGFloat = TextSize.base, relativeTo style: SwiftUI.Font.TextStyle = .body) -> SwiftUI.Font {
            .custom("Inter", size: size, relativeTo: style)
        }
    }

    public enum Motion {
        public static let fast: Double = 0.1
        public static let normal: Double = 0.2
        public static let moderate: Double = 0.3
        /// cubic-bezier(0.4, 0, 0.2, 1)
        public static let easeInOut = Animation.timingCurve(0.4, 0, 0.2, 1, duration: normal)
    }
}

// MARK: - Helpers

extension Color {
    init(hex: UInt32) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255,
            green: Double((hex >> 8) & 0xFF) / 255,
            blue: Double(hex & 0xFF) / 255,
            opacity: 1
        )
    }

    /// A color that follows the system appearance.
    init(light: UInt32, dark: UInt32) {
        #if canImport(UIKit)
        self.init(UIColor { $0.userInterfaceStyle == .dark ? UIColor(Color(hex: dark)) : UIColor(Color(hex: light)) })
        #elseif canImport(AppKit)
        self.init(NSColor(name: nil) {
            $0.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua ? NSColor(Color(hex: dark)) : NSColor(Color(hex: light))
        })
        #else
        self.init(hex: light)
        #endif
    }
}
