// src/components/common/StatusBanner.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, Typography, Spacing } from '../../theme';

interface Props {
  isOffline: boolean;
  syncing: boolean;
  pendingCount: number;
}

export const StatusBanner: React.FC<Props> = ({ isOffline, syncing, pendingCount }) => {
  if (!isOffline && !syncing && pendingCount === 0) return null;

  if (isOffline) {
    return (
      <View
        style={[styles.banner, styles.offline]}
        accessibilityRole="alert"
        accessibilityLabel="You are offline. Changes will sync when connected."
      >
        <Text style={styles.icon}>⚡</Text>
        <Text style={styles.offlineText}>
          Offline mode
          {pendingCount > 0 ? ` · ${pendingCount} pending sync` : ''}
        </Text>
      </View>
    );
  }

  if (syncing) {
    return (
      <View
        style={[styles.banner, styles.syncing]}
        accessibilityRole="alert"
        accessibilityLabel="Syncing data in the background"
      >
        <Text style={styles.icon}>↻</Text>
        <Text style={styles.syncText}>Syncing…</Text>
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[2],
    gap: 6,
  },
  offline: {
    backgroundColor: Colors.offlineBg,
  },
  syncing: {
    backgroundColor: Colors.syncBg,
  },
  icon: {
    fontSize: 12,
  },
  offlineText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.offlineText,
  },
  syncText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.syncText,
  },
});
