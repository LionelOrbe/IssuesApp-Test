// src/types/index.ts

export type IssueStatus = 'open' | 'closed';
export type IssuePriority = 'low' | 'medium' | 'high';

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
  author: string;
  assignee?: string;
  labels?: string[];
  commentCount?: number;
}

export type FilterStatus = 'all' | 'open' | 'closed';

export interface IssuesState {
  items: Issue[];
  selectedIssue: Issue | null;
  loading: boolean;
  refreshing: boolean;
  syncing: boolean;
  error: string | null;
  filter: FilterStatus;
  searchQuery: string;
  lastSyncedAt: string | null;
  isOffline: boolean;
  hasCachedData: boolean;
  pendingUpdates: PendingUpdate[];
}

export interface PendingUpdate {
  issueId: string;
  changes: Partial<Pick<Issue, 'status' | 'priority'>>;
  timestamp: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export type RootStackParamList = {
  IssuesList: undefined;
  IssueDetail: { issueId: string };
};
