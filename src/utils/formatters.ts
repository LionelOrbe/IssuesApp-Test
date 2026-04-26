// src/utils/formatters.ts
import { format, parseISO, formatDistanceToNow } from 'date-fns';
import { IssuePriority, IssueStatus } from '../types';
import { Colors } from '../theme';

/** "11:45 AM, 22 Jan 2026"  — matches Figma timestamp format */
export function formatDateTime(iso: string): string {
  try { return format(parseISO(iso), 'hh:mm aa, dd MMM yyyy'); }
  catch { return iso; }
}

export function formatDate(iso: string): string {
  try { return format(parseISO(iso), 'MMM dd, yyyy'); }
  catch { return iso; }
}

export function formatRelativeTime(iso: string): string {
  try { return formatDistanceToNow(parseISO(iso), { addSuffix: true }); }
  catch { return ''; }
}

export function getPriorityConfig(p: IssuePriority) {
  return {
    high:   { color: Colors.priorityHigh,   label: 'High' },
    medium: { color: Colors.priorityMedium, label: 'Medium' },
    low:    { color: Colors.priorityLow,    label: 'Low' },
  }[p] ?? { color: Colors.priorityLow, label: 'Low' };
}

export function getStatusConfig(s: IssueStatus) {
  if (s === 'closed') return {
    dot: Colors.statusClosedDot, text: Colors.statusClosedText,
    bg: Colors.statusClosedBg, border: Colors.statusClosedBorder, label: 'Closed',
  };
  return {
    dot: Colors.statusOpenDot, text: Colors.statusOpenText,
    bg: Colors.statusOpenBg, border: Colors.statusOpenBorder, label: 'Opened',
  };
}
