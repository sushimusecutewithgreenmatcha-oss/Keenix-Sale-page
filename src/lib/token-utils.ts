/**
 * token-utils.ts — Helper functions for consuming design tokens
 *
 * Usage:
 *   import { cssVar, hsl, token, getCssVar } from "@/lib/token-utils";
 *
 *   // In a style object:
 *   const style = { backgroundColor: hsl("--primary") };
 *
 *   // In Tailwind arbitrary value:
 *   <div className="bg-[hsl(var(--primary))]" />
 */

import type { SemanticColor, ButtonVariant, ComponentSize } from "@/tokens/components";

// ─── CSS variable references ──────────────────────────────────────────────────

/** Return a CSS variable reference: `var(--name)` */
export const cssVar = (name: string): string => `var(${name})`;

/** Return an hsl() call wrapping a CSS variable: `hsl(var(--name))` */
export const hsl = (name: string): string => `hsl(var(${name}))`;

/** Return an hsl() call with alpha: `hsl(var(--name) / alpha)` */
export const hsla = (name: string, alpha: number): string =>
  `hsl(var(${name}) / ${alpha})`;

/** Return an arbitrary Tailwind CSS variable value: `[hsl(var(--name))]` */
export const tw = (name: string): string => `[hsl(var(${name}))]`;


// ─── Runtime CSS variable reader ──────────────────────────────────────────────

/**
 * Read the computed value of a CSS custom property at runtime.
 * Returns an empty string during SSR (no document).
 */
export const getCssVar = (name: string, element?: Element): string => {
  if (typeof document === "undefined") return "";
  const el = element ?? document.documentElement;
  return getComputedStyle(el).getPropertyValue(name).trim();
};

/**
 * Set a CSS custom property on the given element (defaults to :root).
 */
export const setCssVar = (name: string, value: string, element?: Element): void => {
  if (typeof document === "undefined") return;
  const el = (element ?? document.documentElement) as HTMLElement;
  el.style.setProperty(name, value);
};


// ─── Theme switching ──────────────────────────────────────────────────────────

export type Theme = "light" | "dark" | "system";

/**
 * Apply a theme to the document root.
 * Removes stale theme classes/attributes before applying the new one.
 */
export const applyTheme = (theme: Theme): void => {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const resolved: "light" | "dark" =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;

  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.setAttribute("data-theme", resolved);
};

/**
 * Read the current theme from the document root.
 */
export const getTheme = (): "light" | "dark" => {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
};


// ─── Color utilities ──────────────────────────────────────────────────────────

/**
 * Convert a hex color to HSL string (for use in CSS custom properties).
 * Returns format: "H S% L%" — no `hsl()` wrapper.
 */
export const hexToHsl = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  const l = (max + min) / 2;

  if (delta === 0) {
    return `0 0% ${round(l * 100)}%`;
  }

  const s = l < 0.5 ? delta / (max + min) : delta / (2 - max - min);

  let h: number;
  if (max === r)      h = ((g - b) / delta) % 6;
  else if (max === g) h = (b - r) / delta + 2;
  else                h = (r - g) / delta + 4;

  h = round(h * 60);
  if (h < 0) h += 360;

  return `${h} ${round(s * 100)}% ${round(l * 100)}%`;
};

const round = (n: number, decimals = 1) =>
  Math.round(n * 10 ** decimals) / 10 ** decimals;

/**
 * Check whether a hex color meets WCAG contrast ratio requirements.
 * Returns the contrast ratio; AA requires ≥ 4.5 (text) or ≥ 3 (large text).
 */
export const contrastRatio = (hex1: string, hex2: string): number => {
  const lum = (hex: string): number => {
    const c = [hex.slice(1, 3), hex.slice(3, 5), hex.slice(5, 7)].map((h) => {
      const v = parseInt(h, 16) / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };

  const l1 = lum(hex1);
  const l2 = lum(hex2);
  const lighter = Math.max(l1, l2);
  const darker  = Math.min(l1, l2);

  return round((lighter + 0.05) / (darker + 0.05), 2);
};

export const meetsWcagAA  = (hex1: string, hex2: string) => contrastRatio(hex1, hex2) >= 4.5;
export const meetsWcagAAA = (hex1: string, hex2: string) => contrastRatio(hex1, hex2) >= 7;


// ─── Button class builder ─────────────────────────────────────────────────────

/**
 * Generate the Tailwind class string for a Nuxt UI–style button.
 * Replaces {color} with the provided color name at runtime.
 */
export const buildButtonClasses = (
  variant: ButtonVariant = "solid",
  color: SemanticColor   = "primary",
  size: ComponentSize    = "md",
): string => {
  const baseClasses: Record<ButtonVariant, string> = {
    solid:   `bg-${color}-500 text-white hover:bg-${color}-500/75 active:bg-${color}-500/75`,
    outline: `ring ring-inset ring-${color}-500/50 text-${color}-500 hover:bg-${color}-500/10`,
    soft:    `bg-${color}-500/10 text-${color}-500 hover:bg-${color}-500/15`,
    subtle:  `bg-${color}-500/10 ring ring-inset ring-${color}-500/25 text-${color}-500 hover:bg-${color}-500/15`,
    ghost:   `text-${color}-500 hover:bg-${color}-500/10`,
    link:    `text-${color}-500 hover:text-${color}-500/75 underline-offset-4 hover:underline`,
  };

  const sizeClasses: Record<ComponentSize, string> = {
    xs: "px-2 py-1 text-xs rounded-sm gap-1",
    sm: "px-2.5 py-1.5 text-xs rounded-md gap-1.5",
    md: "px-2.5 py-1.5 text-sm rounded-md gap-1.5",
    lg: "px-3 py-2 text-sm rounded-md gap-2",
    xl: "px-3 py-2 text-base rounded-md gap-2",
  };

  return [
    "inline-flex items-center justify-center font-medium",
    "transition-colors duration-150",
    "disabled:opacity-50 disabled:pointer-events-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    `focus-visible:ring-${color}-500`,
    sizeClasses[size],
    baseClasses[variant],
  ].join(" ");
};


// ─── Token reference validator ────────────────────────────────────────────────

const KNOWN_TOKENS = [
  "--primary", "--primary-foreground", "--primary-hover", "--primary-active",
  "--secondary", "--secondary-foreground",
  "--accent", "--accent-foreground",
  "--muted", "--muted-foreground",
  "--destructive", "--destructive-foreground",
  "--success", "--success-foreground",
  "--warning", "--warning-foreground",
  "--info", "--info-foreground",
  "--background", "--foreground",
  "--card", "--card-foreground",
  "--popover", "--popover-foreground",
  "--border", "--input", "--ring",
  "--radius", "--radius-sm", "--radius-md", "--radius-lg",
  "--font-sans", "--font-mono",
  "--text-xs", "--text-sm", "--text-base",
] as const;

export type KnownToken = (typeof KNOWN_TOKENS)[number];

/** Runtime check that a token is resolvable in the current document. */
export const isTokenDefined = (token: string): boolean =>
  getCssVar(token) !== "";

/** Validate all known tokens are present in the document. */
export const validateAllTokens = (): { missing: string[]; ok: string[] } => {
  const missing: string[] = [];
  const ok: string[]      = [];
  for (const t of KNOWN_TOKENS) {
    if (isTokenDefined(t)) ok.push(t);
    else missing.push(t);
  }
  return { missing, ok };
};
