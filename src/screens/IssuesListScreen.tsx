// src/screens/IssuesListScreen.tsx
import React, { useCallback } from 'react';
import {
  FlatList, ListRenderItem, RefreshControl,
  StyleSheet, Text, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIssues } from '../hooks/useIssues';
import { useAppDispatch, useAppSelector } from '../store';
import { setSelectedIssue } from '../store/slices/issuesSlice';
import { IssueCard } from '../components/issues/IssueCard';
import { IssuesHeader } from '../components/issues/IssuesHeader';
import { SearchBar } from '../components/common/SearchBar';
import { FilterTabs } from '../components/common/FilterTabs';
import { StatusBanner } from '../components/common/StatusBanner';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { Colors, Spacing } from '../theme';
import { Issue, RootStackParamList } from '../types';

type NavProp = StackNavigationProp<RootStackParamList, 'IssuesList'>;

export const IssuesListScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const dispatch = useAppDispatch();
  const {
    issues, filter, searchQuery, loading, refreshing, syncing,
    error, isOffline, lastSyncedAt, openCount, closedCount, pendingUpdates,
    refresh, changeFilter, changeSearch,
  } = useIssues();

  const totalCount = useAppSelector(s => s.issues.items.length);

  const handlePress = useCallback((issue: Issue) => {
    dispatch(setSelectedIssue(issue));
    navigation.navigate('IssueDetail', { issueId: issue.id });
  }, [dispatch, navigation]);

  const renderItem: ListRenderItem<Issue> = useCallback(
    ({ item }) => <IssueCard issue={item} onPress={handlePress} />,
    [handlePress],
  );

  const keyExtractor = useCallback((item: Issue) => item.id, []);

  // ── Sticky sub-header: "Issues" label + filter tabs + search ──
  const ListHeader = useCallback(() => (
    <View style={styles.listHeader}>
      {/* Row: "Issues" + filter tabs */}
      <View style={styles.subHeaderRow}>
        <Text style={styles.subHeaderTitle}>Issues</Text>
        <FilterTabs
          selected={filter}
          onChange={changeFilter}
          openCount={openCount}
          closedCount={closedCount}
        />
      </View>
      {/* Search */}
      <SearchBar
        value={searchQuery}
        onChangeText={changeSearch}
        placeholder="Search for"
        hasError={!!error && searchQuery.length > 0}
        errorText={error ? 'An error occurred while searching' : undefined}
      />
    </View>
  ), [filter, searchQuery, openCount, closedCount, error, changeFilter, changeSearch]);

  const ListEmpty = useCallback(() => {
    if (loading) return null;
    return (
      <EmptyState
        title={searchQuery ? 'No issues' : 'No issues yet'}
        subtitle={
          searchQuery
            ? "You're all set — there are no open or closed issues right now.\nNew issues will appear here as soon as they're created."
            : "You're all set — there are no open or closed issues right now.\nNew issues will appear here as soon as they're created."
        }
        actionLabel={searchQuery ? 'Clear search' : undefined}
        onAction={searchQuery ? () => changeSearch('') : undefined}
      />
    );
  }, [loading, searchQuery, changeSearch]);

  // ── First load ──
  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <IssuesHeader
          totalCount={0}
          openCount={0}
          closedCount={0}
          lastSyncedAt={lastSyncedAt}
        />
        <LoadingSkeleton count={5} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Stats header */}
      <IssuesHeader
        totalCount={totalCount}
        openCount={openCount}
        closedCount={closedCount}
        lastSyncedAt={lastSyncedAt}
      />

      {/* Network banners */}
      <StatusBanner isOffline={isOffline} syncing={syncing} pendingCount={pendingUpdates.length} />

      {/* List */}
      <FlatList
        data={issues}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={issues.length === 0 ? styles.emptyContent : styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing} onRefresh={refresh}
            tintColor={Colors.primary} colors={[Colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={8}
        style={{ backgroundColor: Colors.bgCard, borderRadius: 16 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgScreen },
  listHeader: {
    paddingHorizontal: Spacing[4],
    paddingTop: Spacing[4],
    paddingBottom: Spacing[3],
    backgroundColor: Colors.bgCard,
    gap: Spacing[3],  
    borderTopEndRadius: 16,
    borderTopStartRadius: 16,
  },
  subHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  subHeaderTitle: {
    fontSize: 16,
    fontFamily: 'Outfit-Bold',
    color: Colors.textPrimary,
  },
  content: { paddingBottom: Spacing[8] },
  emptyContent: { flexGrow: 1 },
});
