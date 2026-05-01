import { useMemo } from 'react';
import { incidentLabelHe } from '../../domains/complaint/labels';
import { historyRepository } from '../../domains/history/repository';
import type { ReportRecord, ReportStatus } from '../../domains/history/types';
import { formatHebrewDateTime } from '../../shared/datetime';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../components/Button';
import styles from './HistoryScreen.module.css';

const STATUS_LABEL_HE: Record<ReportStatus, string> = {
  drafted: 'טיוטה',
  opened_in_mail_client: 'נפתח באפליקציית הדואר',
  copied: 'הועתק',
};

function statusClass(status: ReportStatus): string {
  if (status === 'opened_in_mail_client') return `${styles.status} ${styles.opened}`;
  if (status === 'copied') return `${styles.status} ${styles.copied}`;
  return styles.status;
}

export function HistoryScreen() {
  const goTo = useAppStore((s) => s.goTo);
  // Read once on render — list is short and we don't need reactive updates inside this screen.
  const records: ReportRecord[] = useMemo(() => historyRepository.list(), []);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0 }}>היסטוריית תלונות</h1>
        <Button type="button" variant="ghost" onClick={() => goTo('home')}>
          חזרה
        </Button>
      </div>

      {records.length === 0 ? (
        <p className={styles.empty}>עדיין לא נשלחו תלונות.</p>
      ) : (
        <ul className={styles.list} style={{ listStyle: 'none', padding: 0 }}>
          {records.map((r) => (
            <li key={r.id} className={styles.item}>
              <div className={styles.row}>
                <span className={styles.title}>
                  קו {r.report.lineNumber} · תחנה {r.report.stationId}
                </span>
                <span className={statusClass(r.status)}>{STATUS_LABEL_HE[r.status]}</span>
              </div>
              <div className={styles.meta}>
                {incidentLabelHe(r.report.incidentType)} ·{' '}
                {formatHebrewDateTime(r.report.occurredAt)}
              </div>
              {r.report.stationName && (
                <div className={styles.meta}>{r.report.stationName}</div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
