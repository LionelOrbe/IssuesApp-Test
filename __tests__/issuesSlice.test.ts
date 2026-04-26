// __tests__/issuesSlice.test.ts
import issuesReducer, {
  setFilter,
  setSearchQuery,
  setOffline,
  applyOptimisticUpdate,
  clearError,
} from '../src/store/slices/issuesSlice';
import { IssuesState } from '../src/types';

const makeIssue = (overrides = {}): any => ({
  id: 'ISS-001',
  title: 'Test issue',
  description: 'desc',
  status: 'open',
  priority: 'medium',
  author: 'alice',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides,
});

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

describe('issuesSlice', () => {
  // ── Synchronous actions ──────────────────────────────────────────────────────

  it('setFilter updates filter', () => {
    const state = issuesReducer(initialState, setFilter('open'));
    expect(state.filter).toBe('open');
  });

  it('setSearchQuery updates query', () => {
    const state = issuesReducer(initialState, setSearchQuery('auth'));
    expect(state.searchQuery).toBe('auth');
  });

  it('setOffline toggles offline flag', () => {
    const state = issuesReducer(initialState, setOffline(true));
    expect(state.isOffline).toBe(true);
    const state2 = issuesReducer(state, setOffline(false));
    expect(state2.isOffline).toBe(false);
  });

  it('clearError removes error string', () => {
    const withError = { ...initialState, error: 'Network error' };
    const state = issuesReducer(withError, clearError());
    expect(state.error).toBeNull();
  });

  // ── applyOptimisticUpdate ────────────────────────────────────────────────────

  it('applyOptimisticUpdate modifies a matching item', () => {
    const issue = makeIssue();
    const withItems = { ...initialState, items: [issue] };
    const state = issuesReducer(
      withItems,
      applyOptimisticUpdate({ id: 'ISS-001', changes: { status: 'closed', priority: 'high' } }),
    );
    expect(state.items[0].status).toBe('closed');
    expect(state.items[0].priority).toBe('high');
  });

  it('applyOptimisticUpdate also updates selectedIssue', () => {
    const issue = makeIssue();
    const withSelected = { ...initialState, items: [issue], selectedIssue: issue };
    const state = issuesReducer(
      withSelected,
      applyOptimisticUpdate({ id: 'ISS-001', changes: { priority: 'low' } }),
    );
    expect(state.selectedIssue?.priority).toBe('low');
  });

  it('applyOptimisticUpdate ignores unknown ids', () => {
    const issue = makeIssue();
    const withItems = { ...initialState, items: [issue] };
    const state = issuesReducer(
      withItems,
      applyOptimisticUpdate({ id: 'ISS-999', changes: { status: 'closed' } }),
    );
    expect(state.items[0].status).toBe('open'); // unchanged
  });

  // ── fetchIssues thunk pending/rejected ──────────────────────────────────────

  it('fetchIssues.pending sets loading when no cached data', () => {
    const action = { type: 'issues/fetch/pending', meta: { arg: false } };
    const state = issuesReducer(initialState, action as any);
    expect(state.loading).toBe(true);
  });

  it('fetchIssues.pending sets syncing when cached data exists', () => {
    const withCache = { ...initialState, hasCachedData: true };
    const action = { type: 'issues/fetch/pending', meta: { arg: false } };
    const state = issuesReducer(withCache, action as any);
    expect(state.syncing).toBe(true);
    expect(state.loading).toBe(false);
  });

  it('fetchIssues.fulfilled updates items and clears loading', () => {
    const issues = [makeIssue(), makeIssue({ id: 'ISS-002', title: 'Second' })];
    const action = {
      type: 'issues/fetch/fulfilled',
      payload: { issues, syncedAt: new Date().toISOString() },
    };
    const loading = { ...initialState, loading: true };
    const state = issuesReducer(loading, action as any);
    expect(state.items).toHaveLength(2);
    expect(state.loading).toBe(false);
    expect(state.hasCachedData).toBe(true);
  });

  it('fetchIssues.rejected stores error message', () => {
    const action = {
      type: 'issues/fetch/rejected',
      payload: 'Network error',
    };
    const loading = { ...initialState, loading: true };
    const state = issuesReducer(loading, action as any);
    expect(state.error).toBe('Network error');
    expect(state.loading).toBe(false);
  });
});
