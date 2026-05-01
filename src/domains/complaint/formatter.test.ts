import { describe, expect, it } from 'vitest';
import type { Operator } from '../operators/types';
import type { BusIncidentReport } from '../reporting/types';
import type { UserProfile } from '../userProfile/types';
import { buildComplaintDraft } from './formatter';

const operator: Operator = {
  id: 'tnufa-shomron',
  name: 'תנופה',
  region: 'שומרון',
  complaintEmail: 'complaints@example.com',
};

const profile: UserProfile = {
  fullName: 'ישראל ישראלי',
  email: 'israel@example.com',
  phone: '050-1234567',
};

const baseReport: BusIncidentReport = {
  id: 'r1',
  operatorId: 'tnufa-shomron',
  stationId: '21540',
  stationName: 'דרך ז\'בוטינסקי / רש"י',
  lineNumber: '285',
  incidentType: 'not_arrived',
  waitTimeMinutes: 25,
  occurredAt: '2026-04-30T15:10:00.000Z',
  userNote: 'חיכיתי עם ילדים בגשם',
};

describe('buildComplaintDraft', () => {
  it('builds the expected subject', () => {
    const draft = buildComplaintDraft(baseReport, profile, operator);
    expect(draft.subject).toBe('תלונה: קו 285 | תחנה 21540 | האוטובוס לא הגיע');
  });

  it('routes to the operator complaint email', () => {
    const draft = buildComplaintDraft(baseReport, profile, operator);
    expect(draft.to).toBe('complaints@example.com');
  });

  it('includes all required body sections', () => {
    const { body } = buildComplaintDraft(baseReport, profile, operator);
    expect(body).toContain('שלום,');
    expect(body).toContain('ברצוני להגיש תלונה על קו 285 של חברת תנופה.');
    expect(body).toContain('פרטי האירוע:');
    expect(body).toContain('- מספר תחנה: 21540');
    expect(body).toContain('- שם תחנה: דרך ז\'בוטינסקי / רש"י');
    expect(body).toContain('- סוג תקלה: האוטובוס לא הגיע');
    expect(body).toContain('- זמן המתנה: כ-25 דקות');
    expect(body).toContain('פרטי הפונה:');
    expect(body).toContain('- שם: ישראל ישראלי');
    expect(body).toContain('- אימייל: israel@example.com');
    expect(body).toContain('- טלפון: 050-1234567');
    expect(body).toContain('הערה נוספת:');
    expect(body).toContain('חיכיתי עם ילדים בגשם');
    expect(body).toContain('אשמח לבדיקה ולטיפול.');
    expect(body).toContain('תודה.');
  });

  it('omits stationName, phone, waitTime, and note when absent', () => {
    const minimal: BusIncidentReport = {
      id: 'r2',
      operatorId: 'tnufa-shomron',
      stationId: '999',
      lineNumber: '12',
      incidentType: 'major_delay',
      occurredAt: '2026-04-30T10:00:00.000Z',
    };
    const minimalProfile: UserProfile = { fullName: 'דנה', email: 'd@e.com' };
    const { body, subject } = buildComplaintDraft(minimal, minimalProfile, operator);
    expect(subject).toBe('תלונה: קו 12 | תחנה 999 | איחור משמעותי');
    expect(body).not.toContain('שם תחנה');
    expect(body).not.toContain('טלפון');
    expect(body).not.toContain('זמן המתנה');
    expect(body).not.toContain('הערה נוספת');
  });

  it('uses the right Hebrew label for skipped_stop', () => {
    const r: BusIncidentReport = { ...baseReport, incidentType: 'skipped_stop' };
    const { body, subject } = buildComplaintDraft(r, profile, operator);
    expect(subject).toContain('האוטובוס דילג על התחנה');
    expect(body).toContain('האוטובוס דילג על התחנה');
  });
});
