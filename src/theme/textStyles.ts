// src/theme/textStyles.ts
// Pre-built text style objects. Import these instead of manually writing
// fontSize + fontWeight + fontFamily every time.
//
// Usage:
//   import { TextStyles } from '../theme/textStyles';
//   <Text style={TextStyles.bodyMd}>Hello</Text>

import { TextStyle } from 'react-native';
import { Typography } from './index';

const { fontFamily: FF, fontSize: FS, lineHeight: LH } = Typography;

const make = (
  family: string,
  size: number,
  lineHeight: number,
  extra?: Partial<TextStyle>,
): TextStyle => ({ fontFamily: family, fontSize: size, lineHeight, ...extra });

export const TextStyles = {
  // ── Display ──────────────────────────────────────────────────
  counter:     make(FF.extrabold, 48, 56, { letterSpacing: -1 }),
  h1:          make(FF.extrabold, FS['2xl'], LH['2xl'], { letterSpacing: -0.5 }),
  h2:          make(FF.bold,      FS.xl,     LH.xl),
  h3:          make(FF.semibold,  FS.lg,     LH.lg),

  // ── Body ─────────────────────────────────────────────────────
  bodyLg:      make(FF.regular,   FS.lg,    LH.lg),
  bodyMd:      make(FF.regular,   FS.md,    LH.md),
  bodyBase:    make(FF.regular,   FS.base,  LH.base),
  bodySm:      make(FF.regular,   FS.sm,    LH.sm),

  // ── Emphasis variants ────────────────────────────────────────
  labelLg:     make(FF.semibold,  FS.lg,    LH.lg),
  labelMd:     make(FF.semibold,  FS.md,    LH.md),
  labelSm:     make(FF.semibold,  FS.sm,    LH.sm),
  labelXs:     make(FF.semibold,  FS.xs,    LH.xs),

  // ── Buttons ──────────────────────────────────────────────────
  button:      make(FF.semibold,  FS.md,    LH.md),

  // ── Meta / timestamps ────────────────────────────────────────
  meta:        make(FF.regular,   FS.sm,    LH.sm),
  metaMedium:  make(FF.medium,    FS.sm,    LH.sm),

  // ── Badge / pill text ────────────────────────────────────────
  badge:       make(FF.semibold,  FS.xs,    LH.xs),
  badgeMd:     make(FF.medium,    FS.sm,    LH.sm),
} as const;
