// src/theme/fonts.ts
// Single source of truth for Outfit font family names.
// React Native resolves these by matching the PostScript name embedded
// in the TTF file (which equals the filename without extension on Android,
// and the registered UIAppFonts name on iOS).

export const Fonts = {
  regular:   'Outfit-Regular',
  medium:    'Outfit-Medium',
  semibold:  'Outfit-SemiBold',
  bold:      'Outfit-Bold',
  extrabold: 'Outfit-ExtraBold',
} as const;

// Convenience map from numeric fontWeight → Outfit variant.
// Use this when you need to match an existing fontWeight value.
export const fontWeightToFamily: Record<string, string> = {
  '400': Fonts.regular,
  '500': Fonts.medium,
  '600': Fonts.semibold,
  '700': Fonts.bold,
  '800': Fonts.extrabold,
};
