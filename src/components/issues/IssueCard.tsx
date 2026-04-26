// src/components/issues/IssueCard.tsx  — pixel-perfect Figma card
import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { Issue } from '../../types';
import { Colors, Fonts, Radii, Spacing, Typography } from '../../theme';
import { StatusBadge, PriorityBadge } from '../common/Badge';
import { formatDateTime } from '../../utils/formatters';

interface Props { issue: Issue; onPress: (i: Issue) => void; }

export const IssueCard: React.FC<Props> = memo(({ issue, onPress }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => onPress(issue)}
    activeOpacity={0.7}
    accessibilityRole="button"
    accessibilityLabel={`${issue.title}, ${issue.status}, ${issue.priority} priority`}
  >
    {/* Row 1: status left — priority right */}
    <View style={styles.topRow}>
      <StatusBadge status={issue.status} />
      <PriorityBadge priority={issue.priority} />
    </View>

    {/* Title */}
    <Text style={styles.title} numberOfLines={1}>{issue.title}</Text>

    {/* Description preview */}
    {issue.description
      ? <Text style={styles.desc} numberOfLines={2}>{issue.description}</Text>
      : null}

    {/* Footer: clock + timestamp */}
    <View style={styles.footer}>
      <Image source={require('../../../assets/icons/clock.png')} style={[styles.clockIcon, { tintColor: Colors.textMuted }]} />
      <Text style={styles.time}>Updated at: {formatDateTime(issue.updatedAt)}</Text>
    </View>
  </TouchableOpacity>
));
IssueCard.displayName = 'IssueCard';

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    padding: Spacing[4],
    marginHorizontal: Spacing[4],
    marginBottom: 10,
    gap: 6,
  },
  topRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 2,
  },
  title: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Fonts.extrabold,
    color: Colors.textPrimary,
    lineHeight: Typography.lineHeight.lg,
  },
  desc: {
    fontSize: Typography.fontSize.base,
    fontFamily: Fonts.regular,
    color: Colors.textSecondary,
    lineHeight: Typography.lineHeight.md,
  },
  footer: {
    flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2,
  },
  time: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontFamily: Fonts.regular,
  },
    clockIcon: {
    width: 16,
    height: 16,
    marginRight: 2,
    resizeMode: 'contain',
  },
});
