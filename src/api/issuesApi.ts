// src/api/issuesApi.ts
import axios, { AxiosInstance, CancelTokenSource } from 'axios';
import { Issue } from '../types';
import { mockApi } from './mockData';

// ── Config ────────────────────────────────────────────────────────────────────
const USE_MOCK = true; // flip to false to hit a real server
const BASE_URL = 'https://your-api.example.com/api/v1';
const MAX_RETRIES = 3;
const BASE_DELAY_MS = 1000;

// ── Axios instance ────────────────────────────────────────────────────────────
const http: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

http.interceptors.response.use(
  res => res,
  async err => {
    const config = err.config as typeof err.config & { _retryCount?: number };
    if (!config || err.response?.status < 500) return Promise.reject(err);
    config._retryCount = config._retryCount ?? 0;
    if (config._retryCount >= MAX_RETRIES) return Promise.reject(err);
    config._retryCount++;
    const backoff = BASE_DELAY_MS * 2 ** (config._retryCount - 1);
    await new Promise(r => setTimeout(r, backoff));
    return http(config);
  },
);

// ── Cancel-token registry ─────────────────────────────────────────────────────
const activeSources = new Map<string, CancelTokenSource>();

function createCancelToken(key: string): CancelTokenSource {
  activeSources.get(key)?.cancel('Superseded by newer request');
  const source = axios.CancelToken.source();
  activeSources.set(key, source);
  return source;
}

// ── Exponential-backoff helper (used for sync retry) ─────────────────────────
export async function withRetry<T>(
  fn: () => Promise<T>,
  retries = MAX_RETRIES,
  delayMs = BASE_DELAY_MS,
): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (retries === 0) throw err;
    await new Promise(r => setTimeout(r, delayMs));
    return withRetry(fn, retries - 1, delayMs * 2);
  }
}

// ── Public API ────────────────────────────────────────────────────────────────
export const issuesApi = {
  /**
   * GET /issues
   * Returns the full list of issues. Cancels any in-flight request for the
   * same key so stale responses never arrive out-of-order.
   */
  fetchIssues: async (): Promise<Issue[]> => {
    if (USE_MOCK) return mockApi.getIssues();

    const src = createCancelToken('fetchIssues');
    const { data } = await http.get<Issue[]>('/issues', {
      cancelToken: src.token,
    });
    return data;
  },

  /**
   * GET /issues/:id
   */
  fetchIssueById: async (id: string): Promise<Issue> => {
    if (USE_MOCK) {
      const issue = await mockApi.getIssueById(id);
      if (!issue) throw new Error(`Issue ${id} not found`);
      return issue;
    }
    const src = createCancelToken(`fetchIssue_${id}`);
    const { data } = await http.get<Issue>(`/issues/${id}`, {
      cancelToken: src.token,
    });
    return data;
  },

  /**
   * PATCH /issues/:id
   */
  updateIssue: async (
    id: string,
    changes: Partial<Pick<Issue, 'status' | 'priority'>>,
  ): Promise<Issue> => {
    if (USE_MOCK) return mockApi.patchIssue(id, changes);
    const { data } = await http.patch<Issue>(`/issues/${id}`, changes);
    return data;
  },

  cancelAll: () => {
    activeSources.forEach(src => src.cancel('Unmount / navigation'));
    activeSources.clear();
  },
};
