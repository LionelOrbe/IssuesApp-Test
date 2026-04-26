// src/components/common/EmptyState.tsx  — matches Figma "No issues yet" screen
import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import { Colors, Spacing, Typography } from '../../theme';
import { AppButton } from './AppButton';

interface Props {
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<Props> = ({
  title = 'No issues yet',
  subtitle = "You're all set — there are no open or closed issues right now.\nNew issues will appear here as soon as they're created.",
  actionLabel,
  onAction,
}) => (
  <View style={styles.wrap}>
     <Image source={require('../../../assets/icons/empty-search.png')} style={[styles.icon, { tintColor: Colors.textMuted }]} />
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.subtitle}>{subtitle}</Text>
    {actionLabel && onAction && (
      <AppButton label={actionLabel} onPress={onAction} style={styles.btn} />
    )}
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: Spacing[8], paddingBottom: Spacing[10],
  },
  iconWrap: {
    width: 64, height: 64,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing[4],
  },
  iconText: { fontSize: 48, lineHeight: 56 },
  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing[2],
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: Typography.lineHeight.md,
    marginBottom: Spacing[5],
  },
  btn: { minWidth: 160 },
  icon: { width: 32, height: 38, marginBottom: Spacing[4], padding: Spacing[2] },
});
