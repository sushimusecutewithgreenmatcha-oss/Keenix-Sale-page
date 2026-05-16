/**
 * Typography Tokens — Nuxt UI Design System
 * Source: "Public Sans" + "JetBrains Mono" as used in the Figma Design Kit
 * Values backed by CSS custom properties defined in design-tokens.css
 */

export const typography = {
  fontFamily: {
    sans:  "var(--font-sans)",
    mono:  "var(--font-mono)",
    serif: "var(--font-serif)",
  },

  fontSize: {
    "2xs": ["var(--text-2xs)", { lineHeight: "var(--line-height-normal)" }],
    xs:    ["var(--text-xs)",   { lineHeight: "var(--line-height-normal)" }],
    sm:    ["var(--text-sm)",   { lineHeight: "var(--line-height-normal)" }],
    base:  ["var(--text-base)", { lineHeight: "var(--line-height-normal)" }],
    lg:    ["var(--text-lg)",   { lineHeight: "var(--line-height-snug)"   }],
    xl:    ["var(--text-xl)",   { lineHeight: "var(--line-height-snug)"   }],
    "2xl": ["var(--text-2xl)",  { lineHeight: "var(--line-height-tight)"  }],
    "3xl": ["var(--text-3xl)",  { lineHeight: "var(--line-height-tight)"  }],
  },

  /** Raw rem values — for non-Tailwind usage */
  fontSizeRaw: {
    "2xs": "0.5rem",
    xs:    "0.75rem",
    sm:    "0.875rem",
    base:  "1rem",
    lg:    "1.125rem",
    xl:    "1.25rem",
    "2xl": "1.375rem",
    "3xl": "1.5rem",
  },

  fontWeight: {
    normal:   "var(--font-normal)",
    medium:   "var(--font-medium)",
    semibold: "var(--font-semibold)",
    bold:     "var(--font-bold)",
  },

  /** Raw weight values */
  fontWeightRaw: {
    normal:   400,
    medium:   500,
    semibold: 600,
    bold:     700,
  },

  lineHeight: {
    none:    "var(--line-height-none)",
    tight:   "var(--line-height-tight)",
    snug:    "var(--line-height-snug)",
    normal:  "var(--line-height-normal)",
    relaxed: "var(--line-height-relaxed)",
    loose:   "var(--line-height-loose)",
  },

  lineHeightRaw: {
    none:    1,
    tight:   1.25,
    snug:    1.375,
    normal:  1.5,
    relaxed: 1.625,
    loose:   2,
  },

  letterSpacing: {
    tighter: "var(--tracking-tighter)",
    tight:   "var(--tracking-tight)",
    normal:  "var(--tracking-normal)",
    wide:    "var(--tracking-wide)",
    wider:   "var(--tracking-wider)",
    widest:  "var(--tracking-widest)",
  },

  letterSpacingRaw: {
    tighter: "-0.05em",
    tight:   "-0.025em",
    normal:  "0em",
    wide:    "0.025em",
    wider:   "0.05em",
    widest:  "0.1em",
  },

  /**
   * Component-level text styles as used in Nuxt UI components.
   * Matches the Figma design kit text styles exactly.
   */
  styles: {
    /** Badge xs */
    badgeXs: {
      fontSize:   "0.5rem",
      lineHeight: "0.75rem",
      fontWeight: 500,
    },
    /** Badge sm */
    badgeSm: {
      fontSize:   "0.625rem",
      lineHeight: "0.75rem",
      fontWeight: 500,
    },
    /** Badge md / Button xs / Input xs */
    bodyXs: {
      fontSize:   "0.75rem",
      lineHeight: "1rem",
      fontWeight: 500,
    },
    /** Button sm–lg / Input sm–lg / Modal description */
    bodySm: {
      fontSize:   "0.875rem",
      lineHeight: "1.25rem",
      fontWeight: 400,
    },
    /** Button xl / Input xl */
    bodyBase: {
      fontSize:   "1rem",
      lineHeight: "1.5rem",
      fontWeight: 400,
    },
    /** Modal title */
    headingSm: {
      fontSize:   "0.875rem",
      lineHeight: "1.25rem",
      fontWeight: 600,
    },
    /** Toast title */
    toastTitle: {
      fontSize:   "0.875rem",
      lineHeight: "1.25rem",
      fontWeight: 500,
    },
  },
} as const;
