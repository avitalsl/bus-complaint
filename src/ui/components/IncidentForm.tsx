import { incidentLabelHe } from '../../domains/complaint/labels';
import type { IncidentType } from '../../domains/reporting/types';
import {
  fromLocalDateTimeInputValue,
  toLocalDateTimeInputValue,
} from '../../shared/datetime';
import { useAppStore } from '../../store/useAppStore';
import { Field, fieldControlClass, fieldRowClass } from './Field';

const INCIDENT_TYPES: IncidentType[] = ['not_arrived', 'major_delay', 'skipped_stop'];

export function IncidentForm() {
  const draft = useAppStore((s) => s.incidentDraft);
  const setIncidentField = useAppStore((s) => s.setIncidentField);

  return (
    <section>
      <h2>פרטי האירוע</h2>

      <div className={fieldRowClass}>
        <Field label="מספר קו" required htmlFor="lineNumber">
          <input
            id="lineNumber"
            className={fieldControlClass}
            type="text"
            inputMode="numeric"
            value={draft.lineNumber}
            onChange={(e) => setIncidentField('lineNumber', e.target.value)}
            placeholder="285"
          />
        </Field>

        <Field label="מספר תחנה" required htmlFor="stationId">
          <input
            id="stationId"
            className={fieldControlClass}
            type="text"
            inputMode="numeric"
            value={draft.stationId}
            onChange={(e) => setIncidentField('stationId', e.target.value)}
            placeholder="21540"
          />
        </Field>
      </div>

      <Field label="שם תחנה (אופציונלי)" htmlFor="stationName">
        <input
          id="stationName"
          className={fieldControlClass}
          type="text"
          value={draft.stationName}
          onChange={(e) => setIncidentField('stationName', e.target.value)}
          placeholder='דרך זבוטינסקי / רש"י'
        />
      </Field>

      <Field label="סוג תקלה" required htmlFor="incidentType">
        <select
          id="incidentType"
          className={fieldControlClass}
          value={draft.incidentType}
          onChange={(e) => setIncidentField('incidentType', e.target.value as IncidentType)}
        >
          {INCIDENT_TYPES.map((t) => (
            <option key={t} value={t}>
              {incidentLabelHe(t)}
            </option>
          ))}
        </select>
      </Field>

      <div className={fieldRowClass}>
        <Field label="זמן המתנה (דקות)" htmlFor="waitTimeMinutes">
          <input
            id="waitTimeMinutes"
            className={fieldControlClass}
            type="number"
            inputMode="numeric"
            min={0}
            value={draft.waitTimeMinutes}
            onChange={(e) => setIncidentField('waitTimeMinutes', e.target.value)}
            placeholder="25"
          />
        </Field>

        <Field label="מועד האירוע" htmlFor="occurredAt">
          <input
            id="occurredAt"
            className={fieldControlClass}
            type="datetime-local"
            value={toLocalDateTimeInputValue(draft.occurredAt)}
            onChange={(e) =>
              setIncidentField('occurredAt', fromLocalDateTimeInputValue(e.target.value))
            }
          />
        </Field>
      </div>

      <Field label="הערה נוספת (אופציונלי)" htmlFor="userNote">
        <textarea
          id="userNote"
          className={fieldControlClass}
          value={draft.userNote}
          onChange={(e) => setIncidentField('userNote', e.target.value)}
          placeholder="פרטים נוספים שיעזרו לטיפול בתלונה"
        />
      </Field>
    </section>
  );
}
