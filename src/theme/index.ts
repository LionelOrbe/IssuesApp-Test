// src/theme/index.ts  ── Light theme extraído del Figma Test Task ──────────────

export { Fonts, fontWeightToFamily } from './fonts';
export const Colors = {
  // ── Backgrounds ─────────────────────────────────────────────
  bgScreen:        '#F9FAFB',
  bgCard:          '#FFFFFF',
  bgHeader:        '#FFFFFF',

  // ── Accent ─────────────────────────────────────────────────
  primary:         '#4F46E5',   // blue-purple buttons, active tab, border focused
  primaryLight:    '#EEF2FF',

  // ── Progress bar ────────────────────────────────────────────
  progressClosed:  '#22C55E',   // green segment
  progressOpen:    '#4F46E5',   // blue segment

  // ── Text ────────────────────────────────────────────────────
  textPrimary:     '#111827',
  textSecondary:   '#6B7280',
  textMuted:       '#9CA3AF',
  textOnPrimary:   '#FFFFFF',
  textError:       '#EF4444',
  textDate:        '#6B7280',

  // ── Borders ─────────────────────────────────────────────────
  borderDefault:   '#E5E7EB',
  borderFocused:   '#4F46E5',
  borderError:     '#EF4444',

  // ── Status – Closed (green) ─────────────────────────────────
  statusClosedDot:    '#22C55E',
  statusClosedText:   '#22C55E',
  statusClosedBg:     '#F0FDF4',
  statusClosedBorder: '#22C55E',

  // ── Status – Opened (blue/purple) ───────────────────────────
  statusOpenDot:    '#4F46E5',
  statusOpenText:   '#4F46E5',
  statusOpenBg:     '#EEF2FF',
  statusOpenBorder: '#4F46E5',

  // ── Priority ─────────────────────────────────────────────────
  priorityHigh:    '#EF4444',
  priorityMedium:  '#F97316',
  priorityLow:     '#22C55E',

  // ── Sync badges (top-right of detail screen) ────────────────
  syncPendingBg:   '#FFF7ED',
  syncPendingText: '#EA580C',
  syncPendingBorder:'#EA580C',
  syncOfflineBg:   '#F3F4F6',
  syncOfflineText: '#6B7280',
  syncOkBg:        '#F0FDF4',
  syncOkText:      '#16A34A',
  syncOkBorder:    '#16A34A',

  // ── Input ────────────────────────────────────────────────────
  bgInput:         '#FFFFFF',
  bgInputDisabled: '#F9FAFB',
  inputShadow:     'rgba(0,0,0,0.04)',

  // ── StatusBanner aliases ────────────────────────────────────
  offlineBg:       '#92400E',
  offlineText:     '#FCD34D',
  syncBg:          'rgba(79,70,229,0.08)',
  syncText:        '#4F46E5',

  // ── Misc ─────────────────────────────────────────────────────
  white:           '#FFFFFF',
  black:           '#000000',
  transparent:     'transparent',
  divider:         '#F3F4F6',
  skeleton:        '#E5E7EB',
  skeletonShimmer: '#F3F4F6',
};

export const Typography = {
  // ── Font families ────────────────────────────────────────────
  fontFamily: {
    regular:   'Outfit-Regular',
    medium:    'Outfit-Medium',
    semibold:  'Outfit-SemiBold',
    bold:      'Outfit-Bold',
    extrabold: 'Outfit-ExtraBold',
  },
  fontSize: {
    xs:   11,
    sm:   12,
    base: 13,
    md:   14,
    lg:   16,
    xl:   18,
    '2xl':24,
    '3xl':36,
    '4xl':48,
  },
  fontWeight: {
    regular:  '400' as const,
    medium:   '500' as const,
    semibold: '600' as const,
    bold:     '700' as const,
    extrabold:'800' as const,
  },
  lineHeight: {
    xs:      16,
    sm:      18,
    base:    20,
    md:      22,
    lg:      24,
    xl:      28,
    '2xl':   32,
  },
};

export const Spacing = {
  0: 0, 1: 4, 2: 8, 3: 12, 4: 16,
  5: 20, 6: 24, 7: 28, 8: 32, 10: 40, 12: 48,
};

export const Radii = {
  xs:   4,
  sm:   6,
  md:   8,
  lg:   12,
  xl:   16,
  '2xl':20,
  full: 9999,
};

export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  header: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
};
