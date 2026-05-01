import type { IncidentType } from '../reporting/types';

export const INCIDENT_LABELS_HE: Record<IncidentType, string> = {
  not_arrived: 'האוטובוס לא הגיע',
  major_delay: 'איחור משמעותי',
  skipped_stop: 'האוטובוס דילג על התחנה',
};

export function incidentLabelHe(type: IncidentType): string {
  return INCIDENT_LABELS_HE[type];
}
