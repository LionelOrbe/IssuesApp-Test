// src/components/common/FilterTabs.tsx  — "All | Closed | Opened" segmented control
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Radii, Shadows, Typography } from '../../theme';
import { FilterStatus } from '../../types';

const TABS: { key: FilterStatus; label: string }[] = [
  { key: 'all',    label: 'All' },
  { key: 'closed', label: 'Closed' },
  { key: 'open',   label: 'Opened' },
];

interface Props {
  selected: FilterStatus;
  onChange: (f: FilterStatus) => void;
  openCount: number;
  closedCount: number;
}

export const FilterTabs: React.FC<Props> = ({ selected, onChange }) => (
  <View style={styles.wrapper}>
    {TABS.map(t => {
      const active = selected === t.key;
      return (
        <TouchableOpacity
          key={t.key}
          style={[styles.tab, active && styles.tabActive]}
          onPress={() => onChange(t.key)}
          activeOpacity={0.7}
          accessibilityRole="tab"
          accessibilityLabel={t.label}
          accessibilityState={{ selected: active }}
        >
          <Text style={[styles.label, active && styles.labelActive]}>{t.label}</Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    backgroundColor: Colors.bgScreen,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    padding: 2,
    alignSelf: 'flex-start',
    height: 40,
  },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: Radii.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabActive: { backgroundColor: Colors.bgCard, ...Shadows.button },
  label: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.textSecondary,
    fontFamily: 'Outfit',
  },
  labelActive: {
    color: Colors.textPrimary,
    fontWeight: Typography.fontWeight.semibold,
    fontFamily: 'Outfit',
  },
});
