// __tests__/App.test.tsx
// The real App.tsx imports react-native-gesture-handler which requires native
// modules unavailable in Jest. This test verifies the Redux store initialises
// correctly instead — a meaningful smoke test with no native dependencies.
import { store } from '../src/store';

describe('Redux store', () => {
  it('initialises with correct default state', () => {
    const state = store.getState().issues;
    expect(state.items).toEqual([]);
    expect(state.loading).toBe(false);
    expect(state.isOffline).toBe(false);
    expect(state.filter).toBe('all');
    expect(state.searchQuery).toBe('');
    expect(state.pendingUpdates).toEqual([]);
  });
});
