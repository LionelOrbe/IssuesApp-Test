// src/store/selectors.ts
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './index';

export const selectAllIssues = (state: RootState) => state.issues.items;
export const selectFilter = (state: RootState) => state.issues.filter;
export const selectSearchQuery = (state: RootState) => state.issues.searchQuery;
export const selectLoading = (state: RootState) => state.issues.loading;
export const selectRefreshing = (state: RootState) => state.issues.refreshing;
export const selectError = (state: RootState) => state.issues.error;
export const selectIsOffline = (state: RootState) => state.issues.isOffline;
export const selectLastSyncedAt = (state: RootState) => state.issues.lastSyncedAt;
export const selectHasCachedData = (state: RootState) => state.issues.hasCachedData;
export const selectSelectedIssue = (state: RootState) => state.issues.selectedIssue;
export const selectPendingUpdates = (state: RootState) => state.issues.pendingUpdates;

export const selectFilteredIssues = createSelector(
  selectAllIssues,
  selectFilter,
  selectSearchQuery,
  (issues, filter, query) => {
    let result = issues;

    if (filter !== 'all') {
      result = result.filter(i => i.status === filter);
    }

    if (query.trim()) {
      const lower = query.toLowerCase();
      result = result.filter(i => i.title.toLowerCase().includes(lower));
    }

    // Sort: open first, then by updatedAt desc
    return [...result].sort((a, b) => {
      if (a.status !== b.status) return a.status === 'open' ? -1 : 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  },
);

export const selectIssueById = (id: string) =>
  createSelector(selectAllIssues, issues => issues.find(i => i.id === id));

export const selectOpenCount = createSelector(
  selectAllIssues,
  issues => issues.filter(i => i.status === 'open').length,
);

export const selectClosedCount = createSelector(
  selectAllIssues,
  issues => issues.filter(i => i.status === 'closed').length,
);

export const selectSyncing = (state: RootState) => state.issues.syncing;
