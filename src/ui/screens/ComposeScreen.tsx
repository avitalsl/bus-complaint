import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../components/Button';
import { IncidentForm } from '../components/IncidentForm';
import { ProfileForm } from '../components/ProfileForm';
import styles from './ComposeScreen.module.css';

export function ComposeScreen() {
  const goTo = useAppStore((s) => s.goTo);
  const prepareDraft = useAppStore((s) => s.prepareDraft);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = prepareDraft();
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
    goTo('preview');
  };

  return (
    <form onSubmit={onSubmit}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0 }}>תלונה חדשה</h1>
        <Button type="button" variant="ghost" onClick={() => goTo('home')}>
          חזרה
        </Button>
      </div>

      <p style={{ color: 'var(--text-muted)', margin: '8px 0 20px' }}>
        מלאו את הפרטים ולחצו "צור תלונה" כדי לעבור לתצוגת מקדימה.
      </p>

      {error && <div className={styles.error}>{error}</div>}

      <IncidentForm />
      <div className={styles.divider} />
      <ProfileForm />

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={() => goTo('home')}>
          ביטול
        </Button>
        <Button type="submit">צור תלונה</Button>
      </div>
    </form>
  );
}
