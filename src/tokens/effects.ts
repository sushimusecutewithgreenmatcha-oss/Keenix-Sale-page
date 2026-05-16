/**
 * Effects Tokens — Nuxt UI Design System
 * Shadows, borders, border-radius, and animation tokens.
 */

// ─── Border Radius ────────────────────────────────────────────────────────────

/**
 * All radii are derived from the single --radius base (0.25rem = 4px).
 * Override --radius in :root to scale all component radii uniformly.
 */
export const borderRadius = {
  none:   "0px",
  sm:     "var(--radius-sm)",
  DEFAULT: "var(--radius)",
  md:     "var(--radius-md)",
  lg:     "var(--radius-lg)",
  xl:     "var(--radius-xl)",
  "2xl":  "var(--radius-2xl)",
  full:   "var(--radius-full)",
} as const;

/** Raw radius values (with --radius = 0.25rem default) */
export const borderRadiusRaw = {
  none:    "0px",
  sm:      "0.125rem",
  DEFAULT: "0.25rem",
  md:      "0.375rem",
  lg:      "0.5rem",
  xl:      "0.75rem",
  "2xl":   "1rem",
  full:    "9999px",
} as const;

/** Per-component radius usage (Nuxt UI defaults) */
export const componentRadius = {
  badge:       { xs: "sm", sm: "sm", md: "md", lg: "md", xl: "md" },
  button:      { all: "md" },
  input:       { all: "md" },
  card:        { all: "lg" },
  modal:       { default: "lg", fullscreen: "none" },
  toast:       { all: "lg" },
  alert:       { all: "lg" },
  avatar:      { all: "full" },
  tabsPill:    { list: "lg", indicator: "md" },
  tabsLink:    { indicator: "full" },
} as const;


// ─── Shadows ──────────────────────────────────────────────────────────────────

export const shadows = {
  none:  "none",
  xs:    "var(--shadow-xs)",
  sm:    "var(--shadow-sm)",
  DEFAULT: "var(--shadow)",
  md:    "var(--shadow-md)",
  lg:    "var(--shadow-lg)",
  xl:    "var(--shadow-xl)",
} as const;

export const shadowsRaw = {
  none:    "none",
  xs:      "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  sm:      "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  md:      "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg:      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl:      "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
} as const;

/** Per-component shadow usage */
export const componentShadows = {
  tabsPillIndicator: "xs",
  modal:             "lg",
  toast:             "lg",
} as const;


// ─── Animation / Transition ───────────────────────────────────────────────────

export const duration = {
  "75":   "var(--duration-75)",
  "100":  "var(--duration-100)",
  "150":  "var(--duration-150)",
  "200":  "var(--duration-200)",
  "300":  "var(--duration-300)",
  "500":  "var(--duration-500)",
  "700":  "var(--duration-700)",
  "1000": "var(--duration-1000)",
} as const;

export const durationRaw = {
  "75":   "75ms",
  "100":  "100ms",
  "150":  "150ms",
  "200":  "200ms",
  "300":  "300ms",
  "500":  "500ms",
  "700":  "700ms",
  "1000": "1000ms",
} as const;

export const easing = {
  linear: "var(--easing-linear)",
  in:     "var(--easing-in)",
  out:    "var(--easing-out)",
  inOut:  "var(--easing-in-out)",
} as const;

export const easingRaw = {
  linear: "linear",
  in:     "cubic-bezier(0.4, 0, 1, 1)",
  out:    "cubic-bezier(0, 0, 0.2, 1)",
  inOut:  "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

/** Standard keyframe animation names (defined in design-tokens.css) */
export const keyframes = {
  fadeIn:          "fade-in",
  fadeOut:         "fade-out",
  scaleIn:         "scale-in",
  scaleOut:        "scale-out",
  slideInFromTop:  "slide-in-from-top",
  slideInFromBottom: "slide-in-from-bottom",
  slideInFromLeft: "slide-in-from-left",
  slideInFromRight: "slide-in-from-right",
  accordionDown:   "accordion-down",
  accordionUp:     "accordion-up",
} as const;

/**
 * Component transition presets.
 * Matches Nuxt UI component animation behaviour.
 */
export const transitions = {
  /** Modal overlay: fade */
  modalOverlay: {
    enter: `${durationRaw["200"]} ${easingRaw.out}`,
    leave: `${durationRaw["200"]} ${easingRaw.in}`,
    enterAnimation: keyframes.fadeIn,
    leaveAnimation: keyframes.fadeOut,
  },
  /** Modal content: scale + fade */
  modalContent: {
    enter: `${durationRaw["200"]} ${easingRaw.out}`,
    leave: `${durationRaw["200"]} ${easingRaw.in}`,
    enterAnimation: keyframes.scaleIn,
    leaveAnimation: keyframes.scaleOut,
  },
  /** Tabs indicator: translate + width */
  tabsIndicator: {
    property: "translate, width",
    duration: durationRaw["200"],
    easing:   easingRaw.inOut,
  },
  /** General color transitions (Button, Input, Tabs trigger) */
  colors: {
    property: "color, background-color, border-color, text-decoration-color, fill, stroke",
    duration: durationRaw["150"],
    easing:   easingRaw.inOut,
  },
} as const;

// ─── Border ───────────────────────────────────────────────────────────────────

export const borderWidth = {
  DEFAULT: "1px",
  "0":     "0px",
  "2":     "2px",
  "4":     "4px",
  "8":     "8px",
} as const;

/** Nuxt UI Separator sizes → border-top widths */
export const separatorWidth = {
  xs: "1px",
  sm: "2px",
  md: "3px",
  lg: "4px",
  xl: "5px",
} as const;
