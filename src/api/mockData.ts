// src/api/mockData.ts
import { Issue } from '../types';

const MOCK_ISSUES: Issue[] = [
  {
    id: 'ISS-001',
    title: 'Fix authentication token refresh loop on mobile',
    description:
      'Users are getting logged out unexpectedly due to a race condition in the token refresh mechanism. The refresh loop starts when multiple requests are made simultaneously and the token expires.',
    status: 'open',
    priority: 'high',
    author: 'sarah.chen',
    assignee: 'mike.ross',
    labels: ['bug', 'auth', 'mobile'],
    commentCount: 12,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-002',
    title: 'Implement dark mode toggle in settings',
    description:
      'Add a dark mode toggle to the settings screen. Should persist preference across app restarts using AsyncStorage. Follow the design specs in Figma.',
    status: 'open',
    priority: 'medium',
    author: 'alex.kim',
    assignee: 'sarah.chen',
    labels: ['feature', 'ui'],
    commentCount: 5,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-003',
    title: 'Optimize image loading in FlatList',
    description:
      'Profile the FlatList performance on low-end Android devices. Images are causing janky scrolling. Consider lazy loading and better caching strategies.',
    status: 'open',
    priority: 'medium',
    author: 'mike.ross',
    labels: ['performance', 'android'],
    commentCount: 8,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-004',
    title: 'Add push notification support for issue updates',
    description:
      'Integrate FCM for Android and APNs for iOS. Users should receive notifications when issues are assigned to them or when there are updates on issues they follow.',
    status: 'open',
    priority: 'high',
    author: 'jenny.wu',
    assignee: 'alex.kim',
    labels: ['feature', 'notifications'],
    commentCount: 3,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-005',
    title: 'Fix crash on Android 10 when opening camera',
    description:
      'App crashes when trying to attach a photo on Android 10 devices. Related to the new scoped storage changes. Need to update file provider configuration.',
    status: 'closed',
    priority: 'high',
    author: 'sarah.chen',
    assignee: 'jenny.wu',
    labels: ['bug', 'android', 'crash'],
    commentCount: 18,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-006',
    title: 'Add swipe-to-delete gesture for list items',
    description:
      'Implement right-to-left swipe gesture on list items to reveal a delete action. Should include a confirmation dialog to prevent accidental deletions.',
    status: 'open',
    priority: 'low',
    author: 'alex.kim',
    labels: ['feature', 'ux', 'gesture'],
    commentCount: 2,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-007',
    title: 'Improve offline mode UX and error messaging',
    description:
      'The current offline indicator is easy to miss. Improve the visual feedback for offline state and pending sync queue. Add retry buttons to failed requests.',
    status: 'closed',
    priority: 'medium',
    author: 'mike.ross',
    assignee: 'sarah.chen',
    labels: ['ux', 'offline'],
    commentCount: 7,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-008',
    title: 'Localization support for 5 languages',
    description:
      'Add i18n support for Spanish, French, German, Japanese, and Portuguese. Use react-native-i18next. All hardcoded strings need to be extracted first.',
    status: 'open',
    priority: 'low',
    author: 'jenny.wu',
    labels: ['feature', 'i18n'],
    commentCount: 4,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-009',
    title: 'Add biometric authentication option',
    description:
      'Allow users to use Face ID or fingerprint to unlock the app. Should be an optional setting that falls back to PIN/password.',
    status: 'closed',
    priority: 'medium',
    author: 'sarah.chen',
    labels: ['feature', 'security', 'auth'],
    commentCount: 9,
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-010',
    title: 'Memory leak in WebSocket connection handler',
    description:
      'The WebSocket connection is not properly cleaned up when the app goes to background. This causes memory usage to grow over time.',
    status: 'open',
    priority: 'high',
    author: 'mike.ross',
    assignee: 'alex.kim',
    labels: ['bug', 'performance', 'memory'],
    commentCount: 6,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-011',
    title: 'Unit tests for Redux reducers',
    description:
      'Add comprehensive test coverage for all Redux slices. Target at least 80% coverage. Include tests for edge cases and error states.',
    status: 'open',
    priority: 'low',
    author: 'jenny.wu',
    labels: ['testing', 'redux'],
    commentCount: 1,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ISS-012',
    title: 'Reduce app bundle size by 30%',
    description:
      'Analyze bundle composition with metro-bundle-analyzer. Remove unused dependencies, enable tree shaking, and split code by feature.',
    status: 'closed',
    priority: 'medium',
    author: 'alex.kim',
    assignee: 'mike.ross',
    labels: ['performance', 'build'],
    commentCount: 11,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

let issues = [...MOCK_ISSUES.map(i => ({ ...i }))];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  getIssues: async (): Promise<Issue[]> => {
    await delay(800 + Math.random() * 400);
    if (Math.random() < 0.05) {
      throw new Error('Network error: Failed to fetch issues');
    }
    return [...issues];
  },

  getIssueById: async (id: string): Promise<Issue | undefined> => {
    await delay(300);
    return issues.find(i => i.id === id);
  },

  patchIssue: async (
    id: string,
    changes: Partial<Pick<Issue, 'status' | 'priority'>>,
  ): Promise<Issue> => {
    await delay(400);
    const idx = issues.findIndex(i => i.id === id);
    if (idx === -1) throw new Error(`Issue ${id} not found`);
    issues[idx] = { ...issues[idx], ...changes, updatedAt: new Date().toISOString() };
    return { ...issues[idx] };
  },
};
