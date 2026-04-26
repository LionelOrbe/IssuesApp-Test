// src/hooks/useIssues.ts
import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  fetchIssues,
  setOffline,
  setFilter,
  setSearchQuery,
  updateIssue,
  applyOptimisticUpdate,
  flushPendingUpdates,
} from '../store/slices/issuesSlice';
import {
  selectFilteredIssues,
  selectFilter,
  selectSearchQuery,
  selectLoading,
  selectRefreshing,
  selectSyncing,
  selectError,
  selectIsOffline,
  selectLastSyncedAt,
  selectHasCachedData,
  selectPendingUpdates,
  selectOpenCount,
  selectClosedCount,
} from '../store/selectors';
import NetInfo from '@react-native-community/netinfo';
import { FilterStatus, Issue } from '../types';

export function useIssues() {
  const dispatch = useAppDispatch();

  const issues = useAppSelector(selectFilteredIssues);
  const filter = useAppSelector(selectFilter);
  const searchQuery = useAppSelector(selectSearchQuery);
  const loading = useAppSelector(selectLoading);
  const refreshing = useAppSelector(selectRefreshing);
  const syncing = useAppSelector(selectSyncing);
  const error = useAppSelector(selectError);
  const isOffline = useAppSelector(selectIsOffline);
  const lastSyncedAt = useAppSelector(selectLastSyncedAt);
  const hasCachedData = useAppSelector(selectHasCachedData);
  const pendingUpdates = useAppSelector(selectPendingUpdates);
  const openCount = useAppSelector(selectOpenCount);
  const closedCount = useAppSelector(selectClosedCount);

  const refresh = useCallback(() => {
    dispatch(fetchIssues(true));
  }, [dispatch]);

  const changeFilter = useCallback(
    (f: FilterStatus) => {
      dispatch(setFilter(f));
    },
    [dispatch],
  );

  const changeSearch = useCallback(
    (q: string) => {
      dispatch(setSearchQuery(q));
    },
    [dispatch],
  );

  const updateIssueData = useCallback(
    (id: string, changes: Partial<Pick<Issue, 'status' | 'priority'>>) => {
      // Optimistic apply immediately
      dispatch(applyOptimisticUpdate({ id, changes }));
      // Then sync to server / queue if offline
      dispatch(updateIssue({ id, changes }));
    },
    [dispatch],
  );

  return {
    issues,
    filter,
    searchQuery,
    loading,
    refreshing,
    syncing,
    error,
    isOffline,
    lastSyncedAt,
    hasCachedData,
    pendingUpdates,
    openCount,
    closedCount,
    refresh,
    changeFilter,
    changeSearch,
    updateIssueData,
  };
}

export function useNetworkMonitor() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const unsub = NetInfo.addEventListener(state => {
      const offline = !state.isConnected;
      dispatch(setOffline(offline));

      // When we come back online, flush pending and re-sync
      if (!offline) {
        dispatch(flushPendingUpdates());
        dispatch(fetchIssues(false));
      }
    });

    return () => unsub();
  }, [dispatch]);
}
