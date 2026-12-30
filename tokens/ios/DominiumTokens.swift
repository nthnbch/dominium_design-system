// Dominium design tokens v2.4.0. GENERATED from tokens/dominium.tokens.json by scripts/build-tokens.mjs: do not edit by hand.
import SwiftUI

public enum Dominium {
    public static let phi: CGFloat = 1.618033988749895

    /// Semantic colours. Each adapts to light / dark automatically.
    public enum Colors {
        public static let bg = adaptive(light: Color(red: 0.980, green: 0.980, blue: 0.980, opacity: 1), dark: Color(red: 0.039, green: 0.039, blue: 0.039, opacity: 1))
        public static let surface = adaptive(light: Color(red: 1.000, green: 1.000, blue: 1.000, opacity: 1), dark: Color(red: 0.078, green: 0.078, blue: 0.078, opacity: 1))
        public static let surfaceSubtle = adaptive(light: Color(red: 0.957, green: 0.957, blue: 0.957, opacity: 1), dark: Color(red: 0.102, green: 0.102, blue: 0.102, opacity: 1))
        public static let fg = adaptive(light: Color(red: 0.051, green: 0.051, blue: 0.051, opacity: 1), dark: Color(red: 0.961, green: 0.961, blue: 0.961, opacity: 1))
        public static let fgMuted = adaptive(light: Color(red: 0.420, green: 0.420, blue: 0.420, opacity: 1), dark: Color(red: 0.639, green: 0.639, blue: 0.639, opacity: 1))
        public static let border = adaptive(light: Color(red: 0.898, green: 0.898, blue: 0.898, opacity: 1), dark: Color(red: 0.180, green: 0.180, blue: 0.180, opacity: 1))
        public static let borderStrong = adaptive(light: Color(red: 0.522, green: 0.522, blue: 0.522, opacity: 1), dark: Color(red: 0.459, green: 0.459, blue: 0.459, opacity: 1))
        public static let primary = adaptive(light: Color(red: 0.039, green: 0.039, blue: 0.039, opacity: 1), dark: Color(red: 0.961, green: 0.961, blue: 0.961, opacity: 1))
        public static let onPrimary = adaptive(light: Color(red: 1.000, green: 1.000, blue: 1.000, opacity: 1), dark: Color(red: 0.039, green: 0.039, blue: 0.039, opacity: 1))
        public static let danger = adaptive(light: Color(red: 0.725, green: 0.110, blue: 0.110, opacity: 1), dark: Color(red: 0.973, green: 0.443, blue: 0.443, opacity: 1))
        public static let dangerFill = adaptive(light: Color(red: 0.863, green: 0.149, blue: 0.149, opacity: 1), dark: Color(red: 0.937, green: 0.267, blue: 0.267, opacity: 1))
        public static let onDanger = adaptive(light: Color(red: 1.000, green: 1.000, blue: 1.000, opacity: 1), dark: Color(red: 0.039, green: 0.039, blue: 0.039, opacity: 1))
        public static let dangerSubtle = adaptive(light: Color(red: 0.996, green: 0.886, blue: 0.886, opacity: 1), dark: Color(red: 0.165, green: 0.071, blue: 0.071, opacity: 1))
        public static let signal = adaptive(light: Color(red: 0.937, green: 0.267, blue: 0.267, opacity: 1), dark: Color(red: 0.937, green: 0.267, blue: 0.267, opacity: 1))
        public static let focus = adaptive(light: Color(red: 0.039, green: 0.039, blue: 0.039, opacity: 1), dark: Color(red: 0.961, green: 0.961, blue: 0.961, opacity: 1))
        public static let scrim = adaptive(light: Color(red: 0.000, green: 0.000, blue: 0.000, opacity: 0.55), dark: Color(red: 0.000, green: 0.000, blue: 0.000, opacity: 0.72))
    }

    /// Fibonacci spacing (pt).
    public enum Space {
        public static let f3: CGFloat = 3
        public static let f5: CGFloat = 5
        public static let f8: CGFloat = 8
        public static let f13: CGFloat = 13
        public static let f21: CGFloat = 21
        public static let f34: CGFloat = 34
        public static let f55: CGFloat = 55
        public static let f89: CGFloat = 89
        public static let f144: CGFloat = 144
        public static let f233: CGFloat = 233
        public static let f377: CGFloat = 377
        // v1 names
        public static let s1 = f3, s2 = f5, s3 = f8, s4 = f13, s5 = f21, s6 = f34, s8 = f55, s10 = f89, s12 = f144, s16 = f233, s20 = f377
    }

    public enum Radius {
        public static let tag: CGFloat = 5
        public static let control: CGFloat = 13
        public static let card: CGFloat = 21
        public static let sheet: CGFloat = 34
        public static let pill: CGFloat = 9999
        // v1 names
        public static let sm: CGFloat = tag, lg: CGFloat = control, xl2: CGFloat = card, xl3: CGFloat = sheet, full: CGFloat = pill
    }

    public enum Size {
        public static let icon: CGFloat = 21
        public static let iconLg: CGFloat = 34
        public static let controlSm: CGFloat = 34
        public static let control: CGFloat = 55
        public static let controlXl: CGFloat = 89
        public static let sidebar: CGFloat = 233
        public static let measure: CGFloat = 610
        public static let container: CGFloat = 1597
    }

    /// Text sizes (pt) of each typography role. Use with .custom("Inter", size:, relativeTo:) for Dynamic Type.
    public enum TypeScale {
        public static let display: CGFloat = 55
        public static let hero: CGFloat = 34
        public static let title: CGFloat = 26
        public static let heading: CGFloat = 21
        public static let lead: CGFloat = 18
        public static let body: CGFloat = 16
        public static let bodySm: CGFloat = 14
        public static let label: CGFloat = 14
        public static let caption: CGFloat = 13
        public static let overline: CGFloat = 13
        public static let brand: CGFloat = 34
    }

    /// Durations in seconds (Fibonacci ms).
    public enum Motion {
        public static let instant: Double = 0
        public static let quick: Double = 0.089
        public static let fast: Double = 0.144
        public static let normal: Double = 0.233
        public static let slow: Double = 0.377
        public static let moderate: Double = slow
        /// cubic-bezier(0.4, 0, 0.2, 1)
        public static let easeInOut = Animation.timingCurve(0.4, 0, 0.2, 1, duration: normal)
    }

    /// Golden type sizes (pt). 16 × φ^(step/4).
    public enum TextSize {
        public static func golden(_ step: Int) -> CGFloat { 16 * pow(phi, CGFloat(step) / 4) }
        public static let caption: CGFloat = 12.6, body: CGFloat = 14.2, base: CGFloat = 16
        public static let card: CGFloat = 20.4, section: CGFloat = 25.9, hero: CGFloat = 41.9
    }

    public enum Font {
        /// The app name, the settings page title and the first name in a greeting only. Never for buttons, labels or body.
        public static func brand(size: CGFloat = TypeScale.brand) -> SwiftUI.Font { .custom("DominiumFraktur-Bold", size: size) }
        /// Everything else, weights 400-800, scales with Dynamic Type.
        public static func sans(size: CGFloat = TextSize.base, relativeTo style: SwiftUI.Font.TextStyle = .body) -> SwiftUI.Font {
            .custom("Inter", size: size, relativeTo: style)
        }
    }

    fileprivate static func adaptive(light: Color, dark: Color) -> Color {
        #if canImport(UIKit)
        return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(dark) : UIColor(light) })
        #elseif canImport(AppKit)
        return Color(NSColor(name: nil) { $0.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua ? NSColor(dark) : NSColor(light) })
        #else
        return light
        #endif
    }
}

/// v1 colour names (1.x API), mapped to the v2 semantic colours.
public enum DominiumColor {
    public static let neutral0 = Color(red: 1.000, green: 1.000, blue: 1.000, opacity: 1)
    public static let neutral50 = Color(red: 0.980, green: 0.980, blue: 0.980, opacity: 1)
    public static let neutral100 = Color(red: 0.957, green: 0.957, blue: 0.957, opacity: 1)
    public static let neutral200 = Color(red: 0.898, green: 0.898, blue: 0.898, opacity: 1)
    public static let neutral300 = Color(red: 0.831, green: 0.831, blue: 0.831, opacity: 1)
    public static let neutral400 = Color(red: 0.639, green: 0.639, blue: 0.639, opacity: 1)
    public static let neutral500 = Color(red: 0.451, green: 0.451, blue: 0.451, opacity: 1)
    public static let neutral600 = Color(red: 0.322, green: 0.322, blue: 0.322, opacity: 1)
    public static let neutral650 = Color(red: 0.251, green: 0.251, blue: 0.251, opacity: 1)
    public static let neutral700 = Color(red: 0.180, green: 0.180, blue: 0.180, opacity: 1)
    public static let neutral800 = Color(red: 0.102, green: 0.102, blue: 0.102, opacity: 1)
    public static let neutral850 = Color(red: 0.078, green: 0.078, blue: 0.078, opacity: 1)
    public static let neutral900 = Color(red: 0.051, green: 0.051, blue: 0.051, opacity: 1)
    public static let neutral950 = Color(red: 0.039, green: 0.039, blue: 0.039, opacity: 1)
    public static let neutral1000 = Color(red: 0.000, green: 0.000, blue: 0.000, opacity: 1)
    public static let bg = Dominium.Colors.bg, fg = Dominium.Colors.fg
    public static let cardBg = Dominium.Colors.surface, cardBorder = Dominium.Colors.border, border = Dominium.Colors.border
    public static let inputBg = Dominium.Colors.bg, inputBorder = Dominium.Colors.borderStrong
    public static let mutedFg = Dominium.Colors.fgMuted, subtleBg = Dominium.Colors.surfaceSubtle
    public static let accentBg = Dominium.Colors.primary, accentFg = Dominium.Colors.onPrimary
    public static let danger = Dominium.Colors.dangerFill, onDanger = Dominium.Colors.onDanger
    public static let dangerLight = Color(red: 0.996, green: 0.886, blue: 0.886, opacity: 1), dangerDark = Color(red: 0.498, green: 0.114, blue: 0.114, opacity: 1)
}
