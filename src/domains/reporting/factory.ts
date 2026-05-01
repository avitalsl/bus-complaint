import { uid } from '../../shared/id';
import type { BusIncidentReport, IncidentDraft } from './types';

export function createIncidentReport(draft: IncidentDraft): BusIncidentReport {
  return {
    id: uid(),
    operatorId: draft.operatorId,
    stationId: draft.stationId.trim(),
    stationName: draft.stationName?.trim() || undefined,
    lineNumber: draft.lineNumber.trim(),
    incidentType: draft.incidentType,
    waitTimeMinutes: draft.waitTimeMinutes,
    occurredAt: draft.occurredAt,
    userNote: draft.userNote?.trim() || undefined,
  };
}
