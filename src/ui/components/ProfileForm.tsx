import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Button } from './Button';
import { Field, fieldControlClass, fieldRowClass } from './Field';

export function ProfileForm() {
  const draft = useAppStore((s) => s.profileDraft);
  const profileSaved = useAppStore((s) => s.profileSaved);
  const setProfileField = useAppStore((s) => s.setProfileField);
  const [expanded, setExpanded] = useState(!profileSaved);

  return (
    <section>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}
      >
        <h2 style={{ margin: 0 }}>פרטי הפונה</h2>
        {profileSaved && (
          <Button
            type="button"
            variant="ghost"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? 'הסתר' : 'ערוך פרטים'}
          </Button>
        )}
      </div>

      {!expanded && profileSaved ? (
        <p style={{ color: 'var(--text-muted)' }}>
          {draft.fullName} · {draft.email}
          {draft.phone ? ` · ${draft.phone}` : ''}
        </p>
      ) : (
        <>
          <Field label="שם מלא" required htmlFor="fullName">
            <input
              id="fullName"
              className={fieldControlClass}
              type="text"
              value={draft.fullName}
              onChange={(e) => setProfileField('fullName', e.target.value)}
              placeholder="ישראל ישראלי"
              autoComplete="name"
            />
          </Field>

          <div className={fieldRowClass}>
            <Field label="אימייל" required htmlFor="email">
              <input
                id="email"
                className={fieldControlClass}
                type="email"
                value={draft.email}
                onChange={(e) => setProfileField('email', e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                dir="ltr"
              />
            </Field>

            <Field label="טלפון (אופציונלי)" htmlFor="phone">
              <input
                id="phone"
                className={fieldControlClass}
                type="tel"
                value={draft.phone}
                onChange={(e) => setProfileField('phone', e.target.value)}
                placeholder="050-1234567"
                autoComplete="tel"
                dir="ltr"
              />
            </Field>
          </div>
        </>
      )}
    </section>
  );
}
