// src/api/cacheService.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Issue, PendingUpdate } from '../types';

const KEYS = {
  ISSUES: '@issues/list',
  LAST_SYNCED: '@issues/lastSynced',
  PENDING_UPDATES: '@issues/pendingUpdates',
} as const;

export const cacheService = {
  saveIssues: async (issues: Issue[]): Promise<void> => {
    await AsyncStorage.setItem(KEYS.ISSUES, JSON.stringify(issues));
  },

  loadIssues: async (): Promise<Issue[] | null> => {
    const raw = await AsyncStorage.getItem(KEYS.ISSUES);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Issue[];
    } catch {
      return null;
    }
  },

  saveLastSynced: async (isoString: string): Promise<void> => {
    await AsyncStorage.setItem(KEYS.LAST_SYNCED, isoString);
  },

  loadLastSynced: async (): Promise<string | null> => {
    return AsyncStorage.getItem(KEYS.LAST_SYNCED);
  },

  savePendingUpdates: async (updates: PendingUpdate[]): Promise<void> => {
    await AsyncStorage.setItem(KEYS.PENDING_UPDATES, JSON.stringify(updates));
  },

  loadPendingUpdates: async (): Promise<PendingUpdate[]> => {
    const raw = await AsyncStorage.getItem(KEYS.PENDING_UPDATES);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as PendingUpdate[];
    } catch {
      return [];
    }
  },

  clearAll: async (): Promise<void> => {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  },
};
