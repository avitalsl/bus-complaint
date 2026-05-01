import type { ComplaintDraft } from '../complaint/types';
import type { BusIncidentReport } from '../reporting/types';
import type { UserProfile } from '../userProfile/types';

// "opened_in_mail_client" — mailto only opens the user's email client; we cannot
// confirm the message was actually sent.
export type ReportStatus = 'drafted' | 'opened_in_mail_client' | 'copied';

// TODO: OCR from bus-stop photo (sourceType: 'image')
// TODO: voice input (sourceType: 'voice')
export type RawSourceType = 'manual' | 'image' | 'voice';

export interface ReportRecord {
  id: string;
  createdAt: string; // ISO
  raw?: {
    sourceType: RawSourceType;
    ocrText?: string;
    voiceTranscript?: string;
    manualInput?: unknown;
  };
  report: BusIncidentReport;
  userProfile: UserProfile;
  complaintDraft: ComplaintDraft;
  status: ReportStatus;
}
