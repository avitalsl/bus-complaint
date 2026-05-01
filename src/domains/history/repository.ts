import { safeGet, safeRemove, safeSet } from '../../shared/storage';
import type { ReportRecord, ReportStatus } from './types';

const KEY = 'bus-complaint:history:v1';
const MAX_ENTRIES = 50;

function readAll(): ReportRecord[] {
  const value = safeGet<ReportRecord[]>(KEY);
  if (!Array.isArray(value)) return [];
  return value;
}

export const historyRepository = {
  list(): ReportRecord[] {
    // newest first
    return readAll().slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  append(record: ReportRecord): void {
    const all = readAll();
    all.push(record);
    // cap newest-N to bound storage
    const sorted = all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    safeSet<ReportRecord[]>(KEY, sorted.slice(0, MAX_ENTRIES));
  },

  updateStatus(id: string, status: ReportStatus): void {
    const all = readAll();
    const next = all.map((r) => (r.id === id ? { ...r, status } : r));
    safeSet<ReportRecord[]>(KEY, next);
  },

  clear(): void {
    safeRemove(KEY);
  },
};
