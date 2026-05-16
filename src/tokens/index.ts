/**
 * Design Token Exports — Nuxt UI → Shadcn/ui
 * Single entry point for all token groups.
 *
 * Usage:
 *   import { colors, typography, spacing, effects, components } from "@/tokens";
 */

export * from "./colors";
export * from "./typography";
export * from "./spacing";
export * from "./effects";
export * from "./components";

// ─── Tailwind CSS config extension ───────────────────────────────────────────
// Drop this object into your tailwind.config.ts → theme.extend

import { colors }     from "./colors";
import { typography } from "./typography";
import { spacing }    from "./spacing";
import { borderRadius, shadows, duration, easing } from "./effects";

export const tailwindThemeExtension = {
  colors: {
    primary:     colors.primary,
    secondary:   colors.secondary,
    accent:      colors.accent,
    muted:       colors.muted,
    destructive: colors.destructive,
    success:     colors.success,
    warning:     colors.warning,
    info:        colors.info,
    background:  colors.background,
    foreground:  colors.foreground,
    card:        colors.card,
    popover:     colors.popover,
    border:      colors.border,
    input:       colors.input,
    ring:        colors.ring,
  },
  fontFamily: typography.fontFamily,
  fontSize:   typography.fontSize,
  fontWeight: typography.fontWeight,
  lineHeight: typography.lineHeight,
  letterSpacing: typography.letterSpacing,
  spacing,
  borderRadius,
  boxShadow:  shadows,
  transitionDuration: duration,
  transitionTimingFunction: easing,
} as const;
