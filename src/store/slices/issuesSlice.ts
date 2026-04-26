// src/store/slices/issuesSlice.ts
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { issuesApi } from '../../api/issuesApi';
import { cacheService } from '../../api/cacheService';
import { FilterStatus, Issue, IssuesState, PendingUpdate } from '../../types';

// ── Initial state ─────────────────────────────────────────────────────────────
const initialState: IssuesState = {
  items: [],
  selectedIssue: null,
  loading: false,
  refreshing: false,
  syncing: false,
  error: null,
  filter: 'all',
  searchQuery: '',
  lastSyncedAt: null,
  isOffline: false,
  hasCachedData: false,
  pendingUpdates: [],
};

// ── Thunks ────────────────────────────────────────────────────────────────────

/** Boot: load cache immediately, then kick off background sync */
export const initIssues = createAsyncThunk('issues/init', async (_, { dispatch }) => {
  const [cached, lastSynced, pendingUpdates] = await Promise.all([
    cacheService.loadIssues(),
    cacheService.loadLastSynced(),
    cacheService.loadPendingUpdates(),
  ]);
  return { cached, lastSynced, pendingUpdates };
});

/** Fetch fresh data from the network */
export const fetchIssues = createAsyncThunk(
  'issues/fetch',
  async (isRefresh: boolean = false, { rejectWithValue }) => {
    try {
      const issues = await issuesApi.fetchIssues();
      await cacheService.saveIssues(issues);
      const now = new Date().toISOString();
      await cacheService.saveLastSynced(now);
      return { issues, syncedAt: now };
    } catch (err: any) {
      return rejectWithValue(err.message ?? 'Unknown error');
    }
  },
);

/** Flush any pending offline updates to the server */
export const flushPendingUpdates = createAsyncThunk(
  'issues/flushPending',
  async (_, { getState, dispatch }) => {
    const state = getState() as { issues: IssuesState };
    const { pendingUpdates } = state.issues;
    if (!pendingUpdates.length) return;

    const succeeded: string[] = [];
    for (const update of pendingUpdates) {
      try {
        await issuesApi.updateIssue(update.issueId, update.changes);
        succeeded.push(update.issueId);
      } catch {
        // leave it in the queue; retry next time
      }
    }
    return succeeded;
  },
);

/** Optimistic update (works offline, queues for sync) */
export const updateIssue = createAsyncThunk(
  'issues/update',
  async (
    payload: { id: string; changes: Partial<Pick<Issue, 'status' | 'priority'>> },
    { getState, rejectWithValue },
  ) => {
    const state = getState() as { issues: IssuesState };
    const { isOffline } = state.issues;

    if (isOffline) {
      // Queue and return — optimistic update already applied via extraReducers
      const update: PendingUpdate = {
        issueId: payload.id,
        changes: payload.changes,
        timestamp: new Date().toISOString(),
      };
      const updated = [
        ...state.issues.pendingUpdates.filter(u => u.issueId !== payload.id),
        update,
      ];
      await cacheService.savePendingUpdates(updated);
      return { issue: null, offline: true, update };
    }

    try {
      const issue = await issuesApi.updateIssue(payload.id, payload.changes);
      // Persist the new list after update
      const updatedItems = state.issues.items.map(i => (i.id === issue.id ? issue : i));
      await cacheService.saveIssues(updatedItems);
      return { issue, offline: false, update: null };
    } catch (err: any) {
      return rejectWithValue(err.message ?? 'Update failed');
    }
  },
);

// ── Slice ─────────────────────────────────────────────────────────────────────
const issuesSlice = createSlice({
  name: 'issues',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<FilterStatus>) {
      state.filter = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setOffline(state, action: PayloadAction<boolean>) {
      state.isOffline = action.payload;
    },
    setSelectedIssue(state, action: PayloadAction<Issue | null>) {
      state.selectedIssue = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
    // Optimistic apply before thunk resolves
    applyOptimisticUpdate(
      state,
      action: PayloadAction<{ id: string; changes: Partial<Issue> }>,
    ) {
      const { id, changes } = action.payload;
      const idx = state.items.findIndex(i => i.id === id);
      if (idx !== -1) {
        state.items[idx] = {
          ...state.items[idx],
          ...changes,
          updatedAt: new Date().toISOString(),
        };
      }
      if (state.selectedIssue?.id === id) {
        state.selectedIssue = {
          ...state.selectedIssue,
          ...changes,
          updatedAt: new Date().toISOString(),
        };
      }
    },
  },
  extraReducers: builder => {
    // ── initIssues ──
    builder.addCase(initIssues.fulfilled, (state, action) => {
      const { cached, lastSynced, pendingUpdates } = action.payload;
      if (cached) {
        state.items = cached;
        state.hasCachedData = true;
      }
      if (lastSynced) state.lastSyncedAt = lastSynced;
      if (pendingUpdates) state.pendingUpdates = pendingUpdates;
    });

    // ── fetchIssues ──
    builder.addCase(fetchIssues.pending, (state, action) => {
      const isRefresh = action.meta.arg as boolean;
      if (isRefresh) {
        state.refreshing = true;
      } else if (!state.hasCachedData) {
        state.loading = true;
      } else {
        state.syncing = true;
      }
      state.error = null;
    });
    builder.addCase(fetchIssues.fulfilled, (state, action) => {
      state.items = action.payload.issues;
      state.lastSyncedAt = action.payload.syncedAt;
      state.loading = false;
      state.refreshing = false;
      state.syncing = false;
      state.hasCachedData = true;
      state.error = null;
    });
    builder.addCase(fetchIssues.rejected, (state, action) => {
      state.loading = false;
      state.refreshing = false;
      state.syncing = false;
      state.error = action.payload as string;
    });

    // ── updateIssue ──
    builder.addCase(updateIssue.fulfilled, (state, action) => {
      if (action.payload.issue) {
        const issue = action.payload.issue;
        const idx = state.items.findIndex(i => i.id === issue.id);
        if (idx !== -1) state.items[idx] = issue;
        if (state.selectedIssue?.id === issue.id) state.selectedIssue = issue;
      }
      if (action.payload.update) {
        // Already queued offline
        const u = action.payload.update;
        state.pendingUpdates = [
          ...state.pendingUpdates.filter(p => p.issueId !== u.issueId),
          u,
        ];
      }
    });

    // ── flushPendingUpdates ──
    builder.addCase(flushPendingUpdates.fulfilled, (state, action) => {
      if (!action.payload) return;
      const succeeded = action.payload;
      state.pendingUpdates = state.pendingUpdates.filter(
        u => !succeeded.includes(u.issueId),
      );
    });
  },
});

export const {
  setFilter,
  setSearchQuery,
  setOffline,
  setSelectedIssue,
  clearError,
  applyOptimisticUpdate,
} = issuesSlice.actions;

export default issuesSlice.reducer;
