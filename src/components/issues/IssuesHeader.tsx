// src/components/issues/IssuesHeader.tsx
// Large stats header from Figma: "Issues | May 15, 2025" + "135" + progress bar + stats
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, Fonts, Radii, Spacing, Typography } from '../../theme';
import { formatDate } from '../../utils/formatters';

interface Props {
  totalCount: number;
  openCount: number;
  closedCount: number;
  lastSyncedAt: string | null;
}

export const IssuesHeader: React.FC<Props> = ({ totalCount, openCount, closedCount, lastSyncedAt }) => {
  const closedRatio = totalCount > 0 ? closedCount / totalCount : 0;
  const openRatio   = totalCount > 0 ? openCount   / totalCount : 0;

  return (
    <View style={styles.wrapper}>
      {/* ── Title row ─────────────────────────────── */}
      <View style={styles.titleRow}>
        <Text style={styles.label}>Issues</Text>
        <Text style={styles.date}>
          {lastSyncedAt ? formatDate(lastSyncedAt) : ''}
        </Text>
      </View>

      {/* ── Big counter ───────────────────────────── */}
      <Text style={styles.counter}>{totalCount === 0 ? 'N/A' : totalCount}</Text>

      {/* ── Progress bar ─────────────────────────── */}
      {totalCount > 0 && (
        <View style={styles.barTrack}>
          {closedRatio > 0 && (
            <View style={[styles.barSegment, { flex: closedRatio, backgroundColor: Colors.progressClosed, borderRadius: Radii.full }]} />
          )}
          {openRatio > 0 && (
            <View style={[styles.barSegment, { flex: openRatio, backgroundColor: Colors.progressOpen, borderRadius: Radii.full}]} />
          )}
        </View>
      )}

      {/* ── Stats row ────────────────────────────── */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Closed</Text>
          <View style={styles.statValue}>
            <Text style={styles.statNumber}>{closedCount}</Text>
            <View style={[styles.dot, { backgroundColor: Colors.progressClosed }]} />
          </View>
        </View>
        <View style={[styles.statItem, styles.statDivider]}>
          <Text style={styles.statLabel}>Opened</Text>
          <View style={styles.statValue}>
            <Text style={styles.statNumber}>{openCount}</Text>
            <View style={[styles.dot, { backgroundColor: Colors.progressOpen }]} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.bgScreen,
    paddingHorizontal: Spacing[4],
    paddingTop: Spacing[4],
    paddingBottom: Spacing[5],
    gap: Spacing[3],
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: Typography.fontSize.md,
    fontFamily: Fonts.bold,
    color: Colors.textPrimary,
  },
  date: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
  },
  counter: {
    fontSize: 48,
    fontFamily: Fonts.extrabold,
    color: Colors.textPrimary,
    lineHeight: 56,
    letterSpacing: -1,
  },
  barTrack: {
    flexDirection: 'row',
    height: 8,
    borderRadius: Radii.full,
    overflow: 'hidden',
    backgroundColor: Colors.borderDefault,
  },
  barSegment: {
    height: 8,
  },
  statsRow: {
    flexDirection: 'row',
  },
  statItem: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    paddingHorizontal: Spacing[4],
    paddingVertical: Spacing[3],
    flex: 1,
    gap: 2,
  },
  statDivider: {
    marginLeft: Spacing[3],
  },
  statLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontFamily: Fonts.medium,
  },
  statValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statNumber: {
    fontSize: Typography.fontSize.xl,
    fontFamily: Fonts.bold,
    color: Colors.textPrimary,
    lineHeight: Typography.lineHeight.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
