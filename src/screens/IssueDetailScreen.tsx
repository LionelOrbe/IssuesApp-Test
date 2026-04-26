// src/screens/IssueDetailScreen.tsx
import React, { useCallback, useState } from 'react';
import {
  ScrollView, StyleSheet, Text, TouchableOpacity, View, Image, Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackScreenProps } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

import { useAppDispatch, useAppSelector } from '../store';
import { updateIssue, applyOptimisticUpdate } from '../store/slices/issuesSlice';
import { selectIssueById, selectIsOffline, selectSyncing } from '../store/selectors';
import { SyncBadge } from '../components/common/Badge';
import { AppButton } from '../components/common/AppButton';
import { BackIcon } from '../components/common/Icon';
import { Colors, Radii, Spacing, Typography, Shadows, Fonts } from '../theme';
import { IssuePriority, IssueStatus, RootStackParamList } from '../types';
import { formatDateTime, getPriorityConfig } from '../utils/formatters';

type Props = StackScreenProps<RootStackParamList, 'IssueDetail'>;
const PRIORITIES: IssuePriority[] = ['low', 'medium', 'high'];

export const IssueDetailScreen: React.FC<Props> = ({ route }) => {
  const { issueId } = route.params;
  const nav = useNavigation();
  const dispatch = useAppDispatch();
  const isOffline = useAppSelector(selectIsOffline);
  const isSyncing = useAppSelector(selectSyncing);
  const issue = useAppSelector(selectIssueById(issueId));

  // Local draft state for optimistic editing
  const [draft, setDraft] = useState<{
    status: IssueStatus;
    priority: IssuePriority;
  } | null>(null);

  const currentStatus   = draft?.status   ?? issue?.status   ?? 'open';
  const currentPriority = draft?.priority ?? issue?.priority ?? 'medium';

  const handleSave = useCallback(() => {
    if (!issue || !draft) return;
    dispatch(applyOptimisticUpdate({ id: issueId, changes: draft }));
    dispatch(updateIssue({ id: issueId, changes: draft }));
    setDraft(null);
  }, [issue, draft, issueId, dispatch]);

  const syncState = isOffline ? 'offline' : isSyncing ? 'pending' : 'synced';
  const hasDraft = draft !== null;

  if (!issue) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.center}><Text style={styles.notFound}>Issue not found</Text></View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* ── Custom nav header ── */}
      <View style={styles.navBar}>
        <TouchableOpacity
          style={styles.backBtn} onPress={() => nav.goBack()}
          accessibilityRole="button" accessibilityLabel="Go Back"
        >
          <BackIcon size={16} color={Colors.primary} />
          <Text style={styles.backLabel}>Go Back</Text>
        </TouchableOpacity>
        <SyncBadge state={hasDraft ? 'pending' : syncState} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Title ── */}
        <Text style={styles.title}>{issue.title}</Text>

        {/* ── Last Updated ── */}
        <View style={styles.metaRow}>
          <Image source={require('../../assets/icons/clock.png')} style={[styles.clockIcon, { tintColor: Colors.textMuted }]} />
          <Text style={styles.metaText}>Last Updated: {formatDateTime(issue.updatedAt)}</Text>
        </View>

        {/* ── Priority segmented ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Image source={require('../../assets/icons/sparks.png')} style={[styles.clockIcon, { tintColor: Colors.textMuted }]} />
            <Text style={styles.sectionTitle}>Priority</Text>
          </View>
          <View style={styles.priorityRow}>
            {PRIORITIES.map(p => {
              const active = currentPriority === p;
              const cfg = getPriorityConfig(p);
              return (
                <TouchableOpacity
                  key={p}
                  style={[
                    styles.priorityBtn,
                    active && { borderColor: cfg.color, backgroundColor: Colors.bgCard, ...Shadows.button },
                  ]}
                  onPress={() => setDraft(d => ({ status: d?.status ?? currentStatus, priority: p }))}
                  activeOpacity={0.7}
                  accessibilityRole="radio"
                  accessibilityLabel={`Priority ${cfg.label}`}
                  accessibilityState={{ checked: active }}
                >
                  {cfg.label === 'High' && <Image source={require('../../assets/icons/high.png')} style={[styles.statusIcon, { tintColor: cfg.color }]} />}
                  {cfg.label === 'Medium' && <Image source={require('../../assets/icons/medium.png')} style={[styles.statusIcon, { tintColor: cfg.color }]} />}
                  {cfg.label === 'Low' && <Image source={require('../../assets/icons/low.png')} style={[styles.statusIcon, { tintColor: cfg.color }]} />}
                  <Text style={[styles.priorityBtnText, { color: active ? Colors.textSecondary : Colors.textMuted }]}>
                    {cfg.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* ── Status toggle ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Image source={require('../../assets/icons/task-list.png')} style={[styles.clockIcon, { tintColor: Colors.textMuted }]} />
            <Text style={styles.sectionTitle}>Status</Text>
          </View>
          <View style={styles.statusRow}>
            {/* Opened option */}
            <TouchableOpacity
              style={[
                styles.statusOption,
                currentStatus === 'open' && styles.statusOptionActive,
              ]}
              onPress={() => setDraft(d => ({ priority: d?.priority ?? currentPriority, status: 'open' }))}
              activeOpacity={0.7}
              accessibilityRole="radio"
              accessibilityLabel="Opened"
              accessibilityState={{ checked: currentStatus === 'open' }}
            >
              <Image source={require('../../assets/icons/opened.png')} style={[styles.statusIcon,]} />
              <Text style={[styles.statusOptionText, currentStatus === 'open' && styles.statusOptionTextActive]}>
                Opened
              </Text>
            </TouchableOpacity>

            {/* Closed option */}
            <TouchableOpacity
              style={[
                styles.statusOption,
                currentStatus === 'closed' && styles.statusOptionActive,
              ]}
              onPress={() => setDraft(d => ({ priority: d?.priority ?? currentPriority, status: 'closed' }))}
              activeOpacity={0.7}
              accessibilityRole="radio"
              accessibilityLabel="Closed"
              accessibilityState={{ checked: currentStatus === 'closed' }}
            >
              <Image source={require('../../assets/icons/closed.png')} style={[styles.statusIcon,]} />
              <Text style={[styles.statusOptionText, currentStatus === 'closed' && styles.statusOptionTextActive]}>
                Closed
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Description ── */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{issue.description}</Text>
        </View>
      </ScrollView>

      {/* ── Fixed Save button ── */}
      <View style={styles.footer}>
        <AppButton
          label="Save"
          onPress={handleSave}
          disabled={!hasDraft}
          style={styles.saveBtn}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgCard },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFound: { color: Colors.textSecondary, fontSize: Typography.fontSize.md },

  // Nav bar
  navBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing[4], paddingVertical: Spacing[3],
    backgroundColor: Colors.bgCard,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backLabel: {
    fontSize: Typography.fontSize.md, fontFamily: Fonts.medium,
    color: Colors.primary,
  },

  // Scroll content
  scroll: { flex: 1 },
  content: { padding: Spacing[4], gap: Spacing[4], paddingBottom: Spacing[4] },

  title: {
    fontSize: Typography.fontSize['2xl'],
    fontFamily: Fonts.extrabold,
    color: Colors.textPrimary,
    lineHeight: Typography.lineHeight['2xl'],
    letterSpacing: -0.5,
  },

  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: -Spacing[1] },
  metaText: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary },

  // Sections
  section: {
    backgroundColor: Colors.bgCard,
    borderTopWidth: 1,
    borderColor: Colors.borderDefault,
    padding: Spacing[4],
    gap: Spacing[3],
    width: Dimensions.get('window').width - Spacing[2],
    marginLeft: -Spacing[3],
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Fonts.semibold,
    color: Colors.textSecondary,
  },
  descriptionSection: {
    width: Dimensions.get('window').width,
    backgroundColor: Colors.bgScreen,
    padding: Spacing[4],
    gap: Spacing[3],
    marginLeft: -Spacing[4],
  },

  // Priority buttons row
  priorityRow: { flexDirection: 'row', gap: Spacing[2], backgroundColor: Colors.bgScreen, padding: Spacing[1], borderRadius: Radii.md, borderColor: Colors.borderDefault, borderWidth: 1 },
  priorityBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 5, paddingVertical: 8,
    borderRadius: Radii.md,
    backgroundColor: Colors.bgScreen,
  },
  priorityBtnText: {
    fontSize: Typography.fontSize.md, fontFamily: Fonts.medium,
  },

  // Status options
  statusRow: {
    flexDirection: 'row',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    overflow: 'hidden',
    backgroundColor: Colors.bgScreen,
    padding: Spacing[1],
  },
  statusOption: {
    flex: 1, paddingVertical: 10, alignItems: 'center',
    backgroundColor: Colors.bgScreen,
    flexDirection: 'row', justifyContent: 'center', gap: 6,
  },
  statusOptionActive: {
    backgroundColor: Colors.bgCard,
    borderRightWidth: 1, borderRightColor: Colors.borderDefault,
    ...Shadows.button,
    borderRadius: Radii.md,
  },
  statusOptionText: {
    fontSize: Typography.fontSize.md, fontFamily: Fonts.medium,
    color: Colors.textMuted
  },
  statusOptionTextActive: { color: Colors.textSecondary, fontFamily: Fonts.semibold },

  // Description
  description: {
    fontSize: Typography.fontSize.md,
    color: Colors.textSecondary,
    lineHeight: Typography.lineHeight.md,
  },

  // Footer Save button
  footer: {
    backgroundColor: Colors.transparent,
    padding: Spacing[4],
  },
  saveBtn: { width: '100%' },
  clockIcon: {
    width: 16,
    height: 16,
    marginRight: 2,
    resizeMode: 'contain',
  },
    statusIcon: {
    width: 20,
    height: 20,
    marginRight: 2,
    resizeMode: 'contain',
  },
});
