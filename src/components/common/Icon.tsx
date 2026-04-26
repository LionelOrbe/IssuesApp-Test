// src/components/common/Icon.tsx
import React from 'react';
import { Text, View, ViewStyle } from 'react-native';

interface P { size?: number; color?: string; style?: ViewStyle; }

export const DiamondIcon: React.FC<P> = ({ size = 14, color = '#EF4444', style }) => (
  <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
    <Text style={{ fontSize: size, color, lineHeight: size + 2, includeFontPadding: false }}>◇</Text>
  </View>
);

export const CheckCircleIcon: React.FC<P> = ({ size = 14, color = '#22C55E', style }) => (
  <View style={[{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }, style]}>
    <Text style={{ fontSize: size * 0.6, color: '#fff', lineHeight: size * 0.8, includeFontPadding: false, marginTop: -1 }}>✓</Text>
  </View>
);

export const SpinnerIcon: React.FC<P> = ({ size = 14, color = '#4F46E5', style }) => (
  <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
    <Text style={{ fontSize: size, color, lineHeight: size + 2, includeFontPadding: false }}>✳</Text>
  </View>
);

export const SearchIcon: React.FC<P> = ({ size = 16, color = '#9CA3AF', style }) => (
  <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
    <Text style={{ fontSize: size, color, lineHeight: size + 2, includeFontPadding: false }}>⌕</Text>
  </View>
);

export const ClockIcon: React.FC<P> = ({ size = 13, color = '#9CA3AF', style }) => (
  <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
    <Text style={{ fontSize: size, color, lineHeight: size + 2, includeFontPadding: false }}>◷</Text>
  </View>
);

export const PriorityListIcon: React.FC<P> = ({ size = 14, color = '#6B7280', style }) => (
  <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
    <Text style={{ fontSize: size, color, lineHeight: size + 2, includeFontPadding: false }}>≡</Text>
  </View>
);

export const BackIcon: React.FC<P> = ({ size = 16, color = '#4F46E5', style }) => (
  <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
    <Text style={{ fontSize: size + 4, color, lineHeight: size + 6, includeFontPadding: false, marginTop: -2 }}>‹</Text>
  </View>
);

export const EmptyBoxIcon: React.FC<P> = ({ size = 56, color = '#D1D5DB', style }) => (
  <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
    <Text style={{ fontSize: size * 0.75, color, lineHeight: size, includeFontPadding: false }}>📭</Text>
  </View>
);
