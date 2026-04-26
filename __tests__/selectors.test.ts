// __tests__/selectors.test.ts
import {
  selectFilteredIssues,
  selectOpenCount,
  selectClosedCount,
} from '../src/store/selectors';
import { RootState } from '../src/store';
import { IssuesState } from '../src/types';

const makeIssue = (overrides = {}): any => ({
  id: 'ISS-001',
  title: 'Test issue',
  description: 'desc',
  status: 'open',
  priority: 'medium',
  author: 'alice',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-02T00:00:00Z',
  labels: [],
  ...overrides,
});

const baseState: IssuesState = {
  items: [
    makeIssue({ id: '1', title: 'Auth bug', status: 'open', priority: 'high' }),
    makeIssue({ id: '2', title: 'Dark mode', status: 'open', priority: 'low' }),
    makeIssue({ id: '3', title: 'Crash fix', status: 'closed', priority: 'high' }),
  ],
  selectedIssue: null,
  loading: false,
  refreshing: false,
  syncing: false,
  error: null,
  filter: 'all',
  searchQuery: '',
  lastSyncedAt: null,
  isOffline: false,
  hasCachedData: true,
  pendingUpdates: [],
};

const makeRoot = (issues: Partial<IssuesState> = {}): RootState =>
  ({ issues: { ...baseState, ...issues } } as RootState);

describe('selectors', () => {
  it('selectFilteredIssues returns all when filter=all', () => {
    const result = selectFilteredIssues(makeRoot());
    expect(result).toHaveLength(3);
  });

  it('selectFilteredIssues filters to open only', () => {
    const result = selectFilteredIssues(makeRoot({ filter: 'open' }));
    expect(result.every(i => i.status === 'open')).toBe(true);
    expect(result).toHaveLength(2);
  });

  it('selectFilteredIssues filters to closed only', () => {
    const result = selectFilteredIssues(makeRoot({ filter: 'closed' }));
    expect(result.every(i => i.status === 'closed')).toBe(true);
    expect(result).toHaveLength(1);
  });

  it('selectFilteredIssues searches by title (case-insensitive)', () => {
    const result = selectFilteredIssues(makeRoot({ searchQuery: 'auth' }));
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('selectFilteredIssues returns empty for no matches', () => {
    const result = selectFilteredIssues(makeRoot({ searchQuery: 'xxxxxxxx' }));
    expect(result).toHaveLength(0);
  });

  it('selectFilteredIssues combines filter and search', () => {
    const result = selectFilteredIssues(
      makeRoot({ filter: 'open', searchQuery: 'dark' }),
    );
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('selectOpenCount returns correct count', () => {
    expect(selectOpenCount(makeRoot())).toBe(2);
  });

  it('selectClosedCount returns correct count', () => {
    expect(selectClosedCount(makeRoot())).toBe(1);
  });
});
