export type IncidentType = 'not_arrived' | 'major_delay' | 'skipped_stop';

export interface BusIncidentReport {
  id: string;
  operatorId: string;
  stationId: string;
  stationName?: string;
  lineNumber: string;
  incidentType: IncidentType;
  waitTimeMinutes?: number;
  occurredAt: string; // ISO
  userNote?: string;
}

export interface IncidentDraft {
  operatorId: string;
  stationId: string;
  stationName?: string;
  lineNumber: string;
  incidentType: IncidentType;
  waitTimeMinutes?: number;
  occurredAt: string;
  userNote?: string;
}
