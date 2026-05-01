import { beforeEach, describe, expect, it } from 'vitest';
import { historyRepository } from './repository';
import type { ReportRecord } from './types';

function makeRecord(id: string, createdAt: string): ReportRecord {
  return {
    id,
    createdAt,
    report: {
      id,
      operatorId: 'tnufa-shomron',
      stationId: '1',
      lineNumber: '1',
      incidentType: 'not_arrived',
      occurredAt: createdAt,
    },
    userProfile: { fullName: 'a', email: 'a@b.com' },
    complaintDraft: { to: 'x@y.com', subject: 's', body: 'b' },
    status: 'drafted',
  };
}

describe('historyRepository', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts empty', () => {
    expect(historyRepository.list()).toEqual([]);
  });

  it('appends and lists newest-first', () => {
    historyRepository.append(makeRecord('1', '2026-01-01T10:00:00.000Z'));
    historyRepository.append(makeRecord('2', '2026-01-02T10:00:00.000Z'));
    historyRepository.append(makeRecord('3', '2026-01-01T15:00:00.000Z'));
    const ids = historyRepository.list().map((r) => r.id);
    expect(ids).toEqual(['2', '3', '1']);
  });

  it('caps to 50 newest entries', () => {
    for (let i = 0; i < 55; i++) {
      const ts = new Date(2026, 0, 1, 0, i).toISOString();
      historyRepository.append(makeRecord(`r${i}`, ts));
    }
    const list = historyRepository.list();
    expect(list).toHaveLength(50);
    // the very oldest should be evicted
    expect(list.map((r) => r.id)).not.toContain('r0');
  });

  it('updates status by id', () => {
    historyRepository.append(makeRecord('1', '2026-01-01T10:00:00.000Z'));
    historyRepository.updateStatus('1', 'opened_in_mail_client');
    expect(historyRepository.list()[0].status).toBe('opened_in_mail_client');
  });

  it('clear empties the list', () => {
    historyRepository.append(makeRecord('1', '2026-01-01T10:00:00.000Z'));
    historyRepository.clear();
    expect(historyRepository.list()).toEqual([]);
  });

  it('does not throw on corrupt JSON', () => {
    localStorage.setItem('bus-complaint:history:v1', '{not json');
    expect(() => historyRepository.list()).not.toThrow();
    expect(historyRepository.list()).toEqual([]);
  });
});
