/**
 * Component-Specific Tokens — Nuxt UI Design System
 * Captures the per-component state tokens, size variants, and
 * color variant patterns extracted from the Figma design kit.
 *
 * These are descriptive records of how Nuxt UI styles each component;
 * wire them into your own component system as needed.
 */

// ─── Shared types ─────────────────────────────────────────────────────────────

export type ComponentSize = "xs" | "sm" | "md" | "lg" | "xl";
export type SemanticColor =
  | "primary" | "secondary" | "success" | "warning" | "error" | "info" | "neutral";
export type ButtonVariant = "solid" | "outline" | "soft" | "subtle" | "ghost" | "link";
export type BadgeVariant  = "solid" | "outline" | "soft" | "subtle";
export type InputVariant  = "outline" | "soft" | "subtle" | "ghost" | "none";


// ─── Button ──────────────────────────────────────────────────────────────────

/**
 * Button variant class patterns (Nuxt UI source: button.ts)
 * {color} is replaced with the semantic color name at render time.
 */
export const buttonVariants: Record<ButtonVariant, {
  base: string;
  hover: string;
  active: string;
  disabled: string;
}> = {
  solid: {
    base:     "bg-{color}-500 text-white",
    hover:    "hover:bg-{color}-500/75",
    active:   "active:bg-{color}-500/75",
    disabled: "disabled:opacity-50",
  },
  outline: {
    base:     "ring ring-inset ring-{color}-500/50 text-{color}-500",
    hover:    "hover:bg-{color}-500/10",
    active:   "active:bg-{color}-500/10",
    disabled: "disabled:opacity-50",
  },
  soft: {
    base:     "bg-{color}-500/10 text-{color}-500",
    hover:    "hover:bg-{color}-500/15",
    active:   "active:bg-{color}-500/15",
    disabled: "disabled:opacity-50",
  },
  subtle: {
    base:     "bg-{color}-500/10 ring ring-inset ring-{color}-500/25 text-{color}-500",
    hover:    "hover:bg-{color}-500/15",
    active:   "active:bg-{color}-500/15",
    disabled: "disabled:opacity-50",
  },
  ghost: {
    base:     "text-{color}-500",
    hover:    "hover:bg-{color}-500/10",
    active:   "active:bg-{color}-500/10",
    disabled: "disabled:opacity-50",
  },
  link: {
    base:     "text-{color}-500",
    hover:    "hover:text-{color}-500/75",
    active:   "active:text-{color}-500/75",
    disabled: "disabled:opacity-50",
  },
};

export const buttonDefaults = {
  color:   "primary" as SemanticColor,
  variant: "solid"   as ButtonVariant,
  size:    "md"      as ComponentSize,
};

/** Button size → icon size mapping */
export const buttonIconSize: Record<ComponentSize, string> = {
  xs: "var(--size-4)",
  sm: "var(--size-4)",
  md: "var(--size-5)",
  lg: "var(--size-5)",
  xl: "var(--size-6)",
};

/** Button loading spinner size */
export const buttonSpinnerSize = buttonIconSize;


// ─── Badge ────────────────────────────────────────────────────────────────────

export const badgeVariants: Record<BadgeVariant, {
  base: string;
}> = {
  solid:   { base: "bg-{color}-500 text-white" },
  outline: { base: "ring ring-inset ring-{color}-500/50 text-{color}-500" },
  soft:    { base: "bg-{color}-500/10 text-{color}-500" },
  subtle:  { base: "bg-{color}-500/10 ring ring-inset ring-{color}-500/25 text-{color}-500" },
};

export const badgeDefaults = {
  color:   "primary" as SemanticColor,
  variant: "solid"   as BadgeVariant,
  size:    "md"      as ComponentSize,
};

export const badgeIconSize: Record<ComponentSize, string> = {
  xs: "var(--size-3)",
  sm: "var(--size-3)",
  md: "var(--size-4)",
  lg: "var(--size-4)",
  xl: "var(--size-4)",
};


// ─── Input ────────────────────────────────────────────────────────────────────

export const inputVariants: Record<InputVariant, {
  base: string;
  focus: string;
}> = {
  outline: {
    base:  "text-highlighted bg-default ring ring-inset ring-accented",
    focus: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-{color}-500",
  },
  soft: {
    base:  "text-highlighted bg-elevated/50 hover:bg-elevated",
    focus: "focus:bg-elevated focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-{color}-500",
  },
  subtle: {
    base:  "text-highlighted bg-elevated ring ring-inset ring-accented",
    focus: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-{color}-500",
  },
  ghost: {
    base:  "text-highlighted bg-transparent hover:bg-elevated",
    focus: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-{color}-500",
  },
  none: {
    base:  "text-highlighted bg-transparent",
    focus: "",
  },
};

export const inputDefaults = {
  color:   "primary"  as SemanticColor,
  variant: "outline"  as InputVariant,
  size:    "md"       as ComponentSize,
};

export const inputIconSize: Record<ComponentSize, string> = {
  xs: "var(--size-4)",
  sm: "var(--size-4)",
  md: "var(--size-5)",
  lg: "var(--size-5)",
  xl: "var(--size-6)",
};


// ─── Alert ────────────────────────────────────────────────────────────────────

export const alertVariants = badgeVariants;

export const alertDefaults = {
  color:   "primary" as SemanticColor,
  variant: "solid"   as BadgeVariant,
};

export const alertIconSize = "var(--size-5)";
export const alertBase     = "rounded-lg p-4 flex gap-2.5";


// ─── Toast ────────────────────────────────────────────────────────────────────

export const toastTokens = {
  root:     "bg-default shadow-lg rounded-lg ring ring-default p-4 flex gap-2.5",
  iconSize: "var(--size-5)",
  titleStyle: {
    fontWeight: "var(--font-medium)",
    fontSize:   "var(--text-sm)",
  },
  animation: {
    enter: "fade-in 200ms ease-out, slide-in-from-bottom 200ms ease-out",
    leave: "fade-out 200ms ease-in",
  },
} as const;


// ─── Card ─────────────────────────────────────────────────────────────────────

export const cardTokens = {
  root:           "rounded-lg overflow-hidden",
  header:         "p-4 sm:px-6",
  body:           "p-4 sm:p-6",
  footer:         "p-4 sm:px-6",
} as const;


// ─── Modal ────────────────────────────────────────────────────────────────────

export const modalTokens = {
  overlay:        "bg-black/50 backdrop-blur-sm",
  content:        "rounded-lg shadow-lg ring ring-default w-[calc(100vw-2rem)] max-w-lg",
  contentFullscreen: "rounded-none shadow-none ring-0 w-screen max-w-none h-screen",
  header:         "px-4 sm:px-6 min-h-16 flex items-center",
  body:           "p-4 sm:p-6",
  footer:         "px-4 sm:px-6 pb-4 sm:pb-6",
  titleStyle: {
    fontWeight: "var(--font-semibold)",
    fontSize:   "var(--text-sm)",
  },
  descriptionStyle: {
    fontSize: "var(--text-sm)",
  },
} as const;


// ─── Avatar ───────────────────────────────────────────────────────────────────

export const avatarSizes = {
  "3xs": "var(--size-4)",
  "2xs": "var(--size-5)",
  xs:    "var(--size-6)",
  sm:    "var(--size-7)",
  md:    "var(--size-8)",
  lg:    "var(--size-9)",
  xl:    "var(--size-10)",
  "2xl": "var(--size-11)",
  "3xl": "var(--size-12)",
} as const;

export const avatarBase = "rounded-full bg-elevated overflow-hidden";


// ─── Tabs ─────────────────────────────────────────────────────────────────────

export const tabsTokens = {
  pill: {
    list:      "bg-elevated rounded-lg p-1 gap-1",
    trigger:   "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
    indicator: "rounded-md shadow-xs",
    indicatorTransition: "transition-[translate,width] duration-200",
  },
  link: {
    list:      "border-b border-default gap-4",
    trigger:   "pb-3 text-sm font-medium transition-colors",
    indicator: "rounded-full h-0.5",
    indicatorTransition: "transition-[translate,width] duration-200",
  },
} as const;


// ─── Separator / Divider ──────────────────────────────────────────────────────

export const separatorTokens = {
  sizes: {
    xs: "border-t",
    sm: "border-t-[2px]",
    md: "border-t-[3px]",
    lg: "border-t-[4px]",
    xl: "border-t-[5px]",
  },
  iconSize: "var(--size-4)",
} as const;
