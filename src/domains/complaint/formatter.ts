import { formatHebrewDateTime } from '../../shared/datetime';
import type { Operator } from '../operators/types';
import type { BusIncidentReport } from '../reporting/types';
import type { UserProfile } from '../userProfile/types';
import { incidentLabelHe } from './labels';
import type { ComplaintDraft } from './types';

export function buildComplaintDraft(
  report: BusIncidentReport,
  profile: UserProfile,
  operator: Operator,
): ComplaintDraft {
  const incidentLabel = incidentLabelHe(report.incidentType);
  const subject = `תלונה: קו ${report.lineNumber} | תחנה ${report.stationId} | ${incidentLabel}`;

  const lines: string[] = [];
  lines.push('שלום,');
  lines.push('');
  lines.push(`ברצוני להגיש תלונה על קו ${report.lineNumber} של חברת ${operator.name}.`);
  lines.push('');
  lines.push('פרטי האירוע:');
  lines.push(`- מספר תחנה: ${report.stationId}`);
  if (report.stationName) {
    lines.push(`- שם תחנה: ${report.stationName}`);
  }
  lines.push(`- סוג תקלה: ${incidentLabel}`);
  if (typeof report.waitTimeMinutes === 'number') {
    lines.push(`- זמן המתנה: כ-${report.waitTimeMinutes} דקות`);
  }
  lines.push(`- מועד האירוע: ${formatHebrewDateTime(report.occurredAt)}`);
  lines.push('');
  lines.push('פרטי הפונה:');
  lines.push(`- שם: ${profile.fullName}`);
  lines.push(`- אימייל: ${profile.email}`);
  if (profile.phone) {
    lines.push(`- טלפון: ${profile.phone}`);
  }
  if (report.userNote) {
    lines.push('');
    lines.push('הערה נוספת:');
    lines.push(report.userNote);
  }
  lines.push('');
  lines.push('אשמח לבדיקה ולטיפול.');
  lines.push('');
  lines.push('תודה.');

  return {
    to: operator.complaintEmail,
    subject,
    body: lines.join('\n'),
  };
}
