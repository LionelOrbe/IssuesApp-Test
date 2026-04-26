// src/components/common/AppButton.tsx
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { Colors, Radii, Typography, Shadows } from '../../theme';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export const AppButton: React.FC<Props> = ({
  label, onPress, variant = 'primary', loading, disabled, style, accessibilityLabel,
}) => {
  const off = disabled || loading;
  return (
    <TouchableOpacity
      style={[
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'ghost' && styles.ghost,
        off && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={off}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: off, busy: loading }}
    >
      {loading
        ? <ActivityIndicator size="small" color={variant === 'primary' ? Colors.white : Colors.primary} />
        : <Text style={[styles.label, variant === 'primary' ? styles.labelPrimary : styles.labelSecondary]}>
            {label}
          </Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 48, borderRadius: Radii.lg,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20,
  },
  primary: { backgroundColor: Colors.primary, ...Shadows.button },
  secondary: {
    backgroundColor: Colors.bgCard,
    borderWidth: 1, borderColor: Colors.borderDefault,
  },
  ghost: { backgroundColor: Colors.transparent },
  disabled: { opacity: 0.55 },
  label: { fontSize: Typography.fontSize.md, fontWeight: Typography.fontWeight.semibold },
  labelPrimary: { color: Colors.white },
  labelSecondary: { color: Colors.textPrimary },
});
