// src/components/common/Badge.tsx
import React from 'react';
import { StyleSheet, Text, View, ViewStyle, Image } from 'react-native';
import { IssuePriority, IssueStatus } from '../../types';
import { Colors, Radii, Typography } from '../../theme';
import { getStatusConfig, getPriorityConfig } from '../../utils/formatters';

// ── Status pill used in cards (filled bg) ─────────────────────────────────────
export const StatusBadge: React.FC<{ status: IssueStatus; style?: ViewStyle }> = ({ status, style }) => {
  const c = getStatusConfig(status);
  return (
    <View style={[styles.statusPill, { backgroundColor: Colors.bgCard }, style]}>
      {status === 'closed'
        ? <Image source={require('../../../assets/icons/closed.png')} style={[styles.statusIcon, { tintColor: c.dot }]} />
        : <Image source={require('../../../assets/icons/opened.png')} style={[styles.statusIcon, { tintColor: c.dot }]} />}
      <Text style={[styles.statusText, { color: Colors.textSecondary }]}>{c.label}</Text>
    </View>
  );
};

// ── Priority label with diamond icon ─────────────────────────────────────────
export const PriorityBadge: React.FC<{ priority: IssuePriority; style?: ViewStyle }> = ({ priority, style }) => {
  const c = getPriorityConfig(priority);
  let iconSource;
  if (c.label === 'High') {
    iconSource = require('../../../assets/icons/high.png');
  } else if (c.label === 'Medium') {
    iconSource = require('../../../assets/icons/medium.png');
  } else {
    iconSource = require('../../../assets/icons/low.png');
  }
  return (
    <View style={[styles.priorityRow, style]}>
      <Image source={iconSource} style={styles.statusIcon} />
      <Text style={[styles.priorityText, { color: Colors.textSecondary}]}>{c.label}</Text>
    </View>
  );
};

// ── Sync state badge (Pending Sync / Offline Mode / Synchronized) ─────────────
type SyncState = 'pending' | 'offline' | 'synced';
export const SyncBadge: React.FC<{ state: SyncState }> = ({ state }) => {
  const map = {
    pending: { bg: Colors.syncPendingBg, text: Colors.syncPendingText, border: Colors.syncPendingBorder, label: 'Pending Sync' },
    offline: { bg: Colors.syncOfflineBg, text: Colors.syncOfflineText, border: Colors.borderDefault,    label: 'Offline Mode' },
    synced:  { bg: Colors.syncOkBg,      text: Colors.syncOkText,      border: Colors.syncOkBorder,     label: 'Synchronized' },
  };
  const c = map[state];
  return (
    <View style={[styles.syncPill, { backgroundColor: c.bg, borderColor: c.border }]}>
      <Text style={[styles.syncText, { color: c.text }]}>{c.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  statusPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 8, paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  statusIcon: {
    width: 20,
    height: 20,
    marginRight: 2,
    resizeMode: 'contain',
  },
  statusText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  priorityRow: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
  },
  priorityText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  syncPill: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: Radii.full, alignSelf: 'flex-start',
  },
  syncText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
  },
});
