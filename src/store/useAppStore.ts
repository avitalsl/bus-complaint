import { create } from 'zustand';
import { buildComplaintDraft } from '../domains/complaint/formatter';
import type { ComplaintDraft } from '../domains/complaint/types';
import { historyRepository } from '../domains/history/repository';
import type { ReportRecord, ReportStatus } from '../domains/history/types';
import { DEFAULT_OPERATOR_ID, getOperator } from '../domains/operators/registry';
import { createIncidentReport } from '../domains/reporting/factory';
import type { IncidentDraft, IncidentType } from '../domains/reporting/types';
import { userProfileRepository } from '../domains/userProfile/repository';
import type { UserProfile } from '../domains/userProfile/types';
import { nowIso } from '../shared/datetime';
import { uid } from '../shared/id';

export type Screen = 'home' | 'compose' | 'preview' | 'history';

export interface IncidentDraftState {
  lineNumber: string;
  stationId: string;
  stationName: string;
  incidentType: IncidentType;
  waitTimeMinutes: string; // kept as string for the input field
  occurredAt: string; // ISO
  userNote: string;
}

export interface ProfileDraftState {
  fullName: string;
  email: string;
  phone: string;
}

export interface AppState {
  currentScreen: Screen;
  operatorId: string;
  incidentDraft: IncidentDraftState;
  profileDraft: ProfileDraftState;
  profileSaved: boolean; // becomes true once a profile exists in storage
  lastRecord: ReportRecord | null;

  goTo(screen: Screen): void;
  setIncidentField<K extends keyof IncidentDraftState>(key: K, value: IncidentDraftState[K]): void;
  setProfileField<K extends keyof ProfileDraftState>(key: K, value: ProfileDraftState[K]): void;
  resetIncident(): void;

  hydrate(): void;
  prepareDraft(): { ok: true; record: ReportRecord } | { ok: false; error: string };
  markStatus(status: ReportStatus): void;
}

function emptyIncidentDraft(): IncidentDraftState {
  return {
    lineNumber: '',
    stationId: '',
    stationName: '',
    incidentType: 'not_arrived',
    waitTimeMinutes: '',
    occurredAt: nowIso(),
    userNote: '',
  };
}

function emptyProfileDraft(): ProfileDraftState {
  return { fullName: '', email: '', phone: '' };
}

function profileFromDraft(d: ProfileDraftState): UserProfile {
  return {
    fullName: d.fullName.trim(),
    email: d.email.trim(),
    phone: d.phone.trim() || undefined,
  };
}

function incidentFromDraft(d: IncidentDraftState, operatorId: string): IncidentDraft {
  const wait = d.waitTimeMinutes.trim();
  return {
    operatorId,
    stationId: d.stationId,
    stationName: d.stationName || undefined,
    lineNumber: d.lineNumber,
    incidentType: d.incidentType,
    waitTimeMinutes: wait === '' ? undefined : Number(wait),
    occurredAt: d.occurredAt,
    userNote: d.userNote || undefined,
  };
}

function validate(
  incident: IncidentDraftState,
  profile: ProfileDraftState,
): string | null {
  if (!incident.lineNumber.trim()) return 'יש להזין מספר קו';
  if (!incident.stationId.trim()) return 'יש להזין מספר תחנה';
  if (!profile.fullName.trim()) return 'יש להזין שם מלא';
  if (!profile.email.trim()) return 'יש להזין כתובת אימייל';
  if (!/^\S+@\S+\.\S+$/.test(profile.email.trim())) return 'כתובת האימייל אינה תקינה';
  if (incident.waitTimeMinutes.trim() !== '' && Number.isNaN(Number(incident.waitTimeMinutes))) {
    return 'זמן ההמתנה חייב להיות מספר';
  }
  return null;
}

export const useAppStore = create<AppState>((set, get) => ({
  currentScreen: 'home',
  operatorId: DEFAULT_OPERATOR_ID,
  incidentDraft: emptyIncidentDraft(),
  profileDraft: emptyProfileDraft(),
  profileSaved: false,
  lastRecord: null,

  goTo: (screen) => set({ currentScreen: screen }),

  setIncidentField: (key, value) =>
    set((s) => ({ incidentDraft: { ...s.incidentDraft, [key]: value } })),

  setProfileField: (key, value) =>
    set((s) => ({ profileDraft: { ...s.profileDraft, [key]: value } })),

  resetIncident: () => set({ incidentDraft: emptyIncidentDraft() }),

  hydrate: () => {
    const saved = userProfileRepository.load();
    if (saved) {
      set({
        profileDraft: {
          fullName: saved.fullName,
          email: saved.email,
          phone: saved.phone ?? '',
        },
        profileSaved: true,
      });
    }
  },

  prepareDraft: () => {
    const state = get();
    const error = validate(state.incidentDraft, state.profileDraft);
    if (error) return { ok: false, error };

    const operator = getOperator(state.operatorId);
    if (!operator) return { ok: false, error: 'מפעיל לא נמצא' };

    const profile = profileFromDraft(state.profileDraft);
    userProfileRepository.save(profile);

    const report = createIncidentReport(incidentFromDraft(state.incidentDraft, operator.id));
    const complaintDraft: ComplaintDraft = buildComplaintDraft(report, profile, operator);

    const record: ReportRecord = {
      id: uid(),
      createdAt: nowIso(),
      raw: { sourceType: 'manual' },
      report,
      userProfile: profile,
      complaintDraft,
      status: 'drafted',
    };
    historyRepository.append(record);

    set({ lastRecord: record, profileSaved: true });
    return { ok: true, record };
  },

  markStatus: (status) => {
    const last = get().lastRecord;
    if (!last) return;
    const updated: ReportRecord = { ...last, status };
    historyRepository.updateStatus(last.id, status);
    set({ lastRecord: updated });
  },
}));
