// Dominium design tokens v2.0.0. GENERATED from tokens/dominium.tokens.json by scripts/build-tokens.mjs: do not edit by hand.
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
    }

    public enum Radius {
        public static let tag: CGFloat = 5
        public static let control: CGFloat = 13
        public static let card: CGFloat = 21
        public static let sheet: CGFloat = 34
        public static let pill: CGFloat = 9999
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
    }

    private static func adaptive(light: Color, dark: Color) -> Color {
        #if canImport(UIKit)
        return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(dark) : UIColor(light) })
        #else
        return light
        #endif
    }
}
