/**
 * Spacing Tokens — Nuxt UI Design System
 * 4px base unit, matching Tailwind's spacing scale.
 * Values backed by CSS custom properties in design-tokens.css.
 */

export const spacing = {
  px:   "var(--space-px)",
  "0":  "var(--space-0)",
  "0.5": "var(--space-0-5)",
  "1":  "var(--space-1)",
  "1.5": "var(--space-1-5)",
  "2":  "var(--space-2)",
  "2.5": "var(--space-2-5)",
  "3":  "var(--space-3)",
  "3.5": "var(--space-3-5)",
  "4":  "var(--space-4)",
  "5":  "var(--space-5)",
  "6":  "var(--space-6)",
  "7":  "var(--space-7)",
  "8":  "var(--space-8)",
  "9":  "var(--space-9)",
  "10": "var(--space-10)",
  "11": "var(--space-11)",
  "12": "var(--space-12)",
  "14": "var(--space-14)",
  "16": "var(--space-16)",
  "20": "var(--space-20)",
  "24": "var(--space-24)",
  "32": "var(--space-32)",
  "40": "var(--space-40)",
  "48": "var(--space-48)",
  "56": "var(--space-56)",
  "64": "var(--space-64)",
} as const;

/** Raw rem values for reference and non-Tailwind usage */
export const spacingRaw = {
  px:    "1px",
  "0":   "0px",
  "0.5": "0.125rem",
  "1":   "0.25rem",
  "1.5": "0.375rem",
  "2":   "0.5rem",
  "2.5": "0.625rem",
  "3":   "0.75rem",
  "3.5": "0.875rem",
  "4":   "1rem",
  "5":   "1.25rem",
  "6":   "1.5rem",
  "7":   "1.75rem",
  "8":   "2rem",
  "9":   "2.25rem",
  "10":  "2.5rem",
  "11":  "2.75rem",
  "12":  "3rem",
  "14":  "3.5rem",
  "16":  "4rem",
  "20":  "5rem",
  "24":  "6rem",
  "32":  "8rem",
  "40":  "10rem",
  "48":  "12rem",
  "56":  "14rem",
  "64":  "16rem",
} as const;

/** Icon and avatar size tokens */
export const iconSizes = {
  "3":  "var(--size-3)",
  "4":  "var(--size-4)",
  "5":  "var(--size-5)",
  "6":  "var(--size-6)",
  "7":  "var(--size-7)",
  "8":  "var(--size-8)",
  "9":  "var(--size-9)",
  "10": "var(--size-10)",
  "11": "var(--size-11)",
  "12": "var(--size-12)",
} as const;

/** Raw icon sizes */
export const iconSizesRaw = {
  "3":  "0.75rem",
  "4":  "1rem",
  "5":  "1.25rem",
  "6":  "1.5rem",
  "7":  "1.75rem",
  "8":  "2rem",
  "9":  "2.25rem",
  "10": "2.5rem",
  "11": "2.75rem",
  "12": "3rem",
} as const;

/**
 * Component padding presets.
 * Each entry is [paddingX, paddingY] in rem.
 */
export const componentPadding = {
  button: {
    xs: { x: "0.5rem",    y: "0.25rem"  },
    sm: { x: "0.625rem",  y: "0.375rem" },
    md: { x: "0.625rem",  y: "0.375rem" },
    lg: { x: "0.75rem",   y: "0.5rem"   },
    xl: { x: "0.75rem",   y: "0.5rem"   },
  },
  input: {
    xs: { x: "0.5rem",    y: "0.25rem"  },
    sm: { x: "0.625rem",  y: "0.375rem" },
    md: { x: "0.625rem",  y: "0.375rem" },
    lg: { x: "0.75rem",   y: "0.5rem"   },
    xl: { x: "0.75rem",   y: "0.5rem"   },
  },
  badge: {
    xs: { x: "0.25rem",  y: "0.125rem" },
    sm: { x: "0.375rem", y: "0.25rem"  },
    md: { x: "0.5rem",   y: "0.25rem"  },
    lg: { x: "0.5rem",   y: "0.25rem"  },
    xl: { x: "0.625rem", y: "0.25rem"  },
  },
  card: {
    default: { all: "1rem"  },
    sm:      { all: "1.5rem" },
  },
  modal: {
    header: { x: "1.5rem", minHeight: "4rem" },
    body:   { all: "1rem"  },
    bodySm: { all: "1.5rem" },
  },
  toast: {
    root: { all: "1rem" },
    gap:  "0.625rem",
  },
  alert: {
    root: { all: "1rem" },
  },
} as const;

export type SpacingKey = keyof typeof spacing;
export type IconSizeKey = keyof typeof iconSizes;
