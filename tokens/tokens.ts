/** Dominium design tokens v2.2.0. GENERATED from tokens/dominium.tokens.json by scripts/build-tokens.mjs: do not edit by hand. */
export const tokens = {
  "version": "2.2.0",
  "phi": 1.618033988749895,
  "color": {
    "bg": {
      "light": "#FAFAFA",
      "dark": "#0A0A0A"
    },
    "surface": {
      "light": "#FFFFFF",
      "dark": "#141414"
    },
    "surface-subtle": {
      "light": "#F4F4F4",
      "dark": "#1A1A1A"
    },
    "fg": {
      "light": "#0D0D0D",
      "dark": "#F5F5F5"
    },
    "fg-muted": {
      "light": "#6B6B6B",
      "dark": "#A3A3A3"
    },
    "border": {
      "light": "#E5E5E5",
      "dark": "#2E2E2E"
    },
    "border-strong": {
      "light": "#858585",
      "dark": "#757575"
    },
    "primary": {
      "light": "#0A0A0A",
      "dark": "#F5F5F5"
    },
    "on-primary": {
      "light": "#FFFFFF",
      "dark": "#0A0A0A"
    },
    "danger": {
      "light": "#B91C1C",
      "dark": "#F87171"
    },
    "danger-fill": {
      "light": "#DC2626",
      "dark": "#EF4444"
    },
    "on-danger": {
      "light": "#FFFFFF",
      "dark": "#0A0A0A"
    },
    "danger-subtle": {
      "light": "#FEE2E2",
      "dark": "#2A1212"
    },
    "signal": {
      "light": "#EF4444",
      "dark": "#EF4444"
    },
    "focus": {
      "light": "#0A0A0A",
      "dark": "#F5F5F5"
    },
    "scrim": {
      "light": "rgba(0, 0, 0, 0.55)",
      "dark": "rgba(0, 0, 0, 0.72)"
    }
  },
  "neutral": {
    "0": "#FFFFFF",
    "50": "#FAFAFA",
    "100": "#F4F4F4",
    "200": "#E5E5E5",
    "300": "#D4D4D4",
    "400": "#A3A3A3",
    "500": "#737373",
    "600": "#525252",
    "650": "#404040",
    "700": "#2E2E2E",
    "800": "#1A1A1A",
    "850": "#141414",
    "900": "#0D0D0D",
    "950": "#0A0A0A",
    "1000": "#000000"
  },
  "red": {
    "100": "#FEE2E2",
    "400": "#F87171",
    "500": "#EF4444",
    "600": "#DC2626",
    "700": "#B91C1C",
    "900": "#7F1D1D"
  },
  "fibonacci": [
    1,
    2,
    3,
    5,
    8,
    13,
    21,
    34,
    55,
    89,
    144,
    233,
    377,
    610,
    987,
    1597
  ],
  "space": {
    "3": 3,
    "5": 5,
    "8": 8,
    "13": 13,
    "21": 21,
    "34": 34,
    "55": 55,
    "89": 89,
    "144": 144,
    "233": 233,
    "377": 377
  },
  "radius": {
    "tag": 5,
    "control": 13,
    "card": 21,
    "sheet": 34,
    "pill": 9999
  },
  "size": {
    "icon": 21,
    "icon-lg": 34,
    "control-sm": 34,
    "control": 55,
    "control-xl": 89,
    "sidebar": 233,
    "measure": 610,
    "container": 1597
  },
  "breakpoint": {
    "medium": 610,
    "expanded": 987,
    "wide": 1597
  },
  "font": {
    "display": [
      "DominiumFraktur",
      "UnifrakturCook",
      "UnifrakturMaguntia",
      "serif"
    ],
    "sans": [
      "Inter",
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "Roboto",
      "sans-serif"
    ],
    "mono": [
      "JetBrains Mono",
      "ui-monospace",
      "SFMono-Regular",
      "Menlo",
      "monospace"
    ]
  },
  "step": {
    "0": "1rem",
    "1": "1.128rem",
    "2": "1.272rem",
    "3": "1.435rem",
    "4": "1.618rem",
    "6": "2.058rem",
    "8": "2.618rem",
    "10": "3.330rem",
    "12": "4.236rem",
    "-4": "0.618rem",
    "-2": "0.786rem",
    "-1": "0.887rem"
  },
  "typography": {
    "display": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "4.236rem",
      "fontWeight": 800,
      "lineHeight": 1.05,
      "letterSpacing": "-0.03em",
      "sp": 55
    },
    "hero": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "2.618rem",
      "fontWeight": 800,
      "lineHeight": 1.15,
      "letterSpacing": "-0.02em",
      "sp": 34
    },
    "title": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "1.618rem",
      "fontWeight": 800,
      "lineHeight": 1.15,
      "letterSpacing": "-0.01em",
      "sp": 26
    },
    "heading": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "1.272rem",
      "fontWeight": 700,
      "lineHeight": 1.272,
      "letterSpacing": "0",
      "sp": 21
    },
    "lead": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "1.128rem",
      "fontWeight": 400,
      "lineHeight": 1.618,
      "letterSpacing": "0",
      "sp": 18
    },
    "body": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "1rem",
      "fontWeight": 400,
      "lineHeight": 1.618,
      "letterSpacing": "0",
      "sp": 16
    },
    "body-sm": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "0.887rem",
      "fontWeight": 400,
      "lineHeight": 1.618,
      "letterSpacing": "0",
      "sp": 14
    },
    "label": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "0.887rem",
      "fontWeight": 600,
      "lineHeight": 1.272,
      "letterSpacing": "0",
      "sp": 14
    },
    "caption": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "0.786rem",
      "fontWeight": 600,
      "lineHeight": 1.272,
      "letterSpacing": "0.02em",
      "sp": 13
    },
    "overline": {
      "fontFamily": [
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "sans-serif"
      ],
      "fontSize": "0.786rem",
      "fontWeight": 700,
      "lineHeight": 1.272,
      "letterSpacing": "0.08em",
      "sp": 13
    },
    "brand": {
      "fontFamily": [
        "DominiumFraktur",
        "UnifrakturCook",
        "UnifrakturMaguntia",
        "serif"
      ],
      "fontSize": "2.058rem",
      "fontWeight": 700,
      "lineHeight": 1.05,
      "letterSpacing": "0",
      "sp": 34
    }
  },
  "shadow": {
    "1": {
      "light": "0 1px 2px rgba(0, 0, 0, 0.06)",
      "dark": "0 1px 2px rgba(0, 0, 0, 0.5)"
    },
    "2": {
      "light": "0 3px 8px rgba(0, 0, 0, 0.08)",
      "dark": "0 3px 8px rgba(0, 0, 0, 0.55)"
    },
    "3": {
      "light": "0 8px 21px rgba(0, 0, 0, 0.10)",
      "dark": "0 8px 21px rgba(0, 0, 0, 0.6)"
    },
    "4": {
      "light": "0 13px 34px rgba(0, 0, 0, 0.14)",
      "dark": "0 13px 34px rgba(0, 0, 0, 0.7)"
    }
  },
  "duration": {
    "instant": 0,
    "quick": 89,
    "fast": 144,
    "normal": 233,
    "slow": 377
  },
  "easing": {
    "standard": [
      0.4,
      0,
      0.2,
      1
    ],
    "enter": [
      0,
      0,
      0.2,
      1
    ],
    "exit": [
      0.4,
      0,
      1,
      1
    ]
  },
  "z": {
    "base": 0,
    "raised": 10,
    "sticky": 200,
    "overlay": 400,
    "modal": 500,
    "toast": 600,
    "tooltip": 700
  },
  "icon": {
    "glyphRatio": 0.618,
    "adaptiveGlyphRatio": 0.412,
    "ink": "#000000",
    "paper": "#FFFFFF"
  }
} as const;

export const PHI = tokens.phi;
export type Tokens = typeof tokens;
export type ColorToken = keyof typeof tokens.color;
export type Theme = 'light' | 'dark';

/** Golden type size in rem: 1rem × φ^(step/4). */
export const goldenRem = (step: number): string => `${Math.round(Math.pow(tokens.phi, step / 4) * 1000) / 1000}rem`;

/** Resolve a semantic colour for a theme. */
export const color = (name: ColorToken, theme: Theme = 'light'): string => tokens.color[name][theme];

export default tokens;
