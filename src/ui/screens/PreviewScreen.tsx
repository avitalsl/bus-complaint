import { useState } from 'react';
import { copyToClipboard } from '../../domains/delivery/clipboard';
import { buildMailtoUrl } from '../../domains/delivery/mailto';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../components/Button';
import { ComplaintPreview } from '../components/ComplaintPreview';

export function PreviewScreen() {
  const goTo = useAppStore((s) => s.goTo);
  const lastRecord = useAppStore((s) => s.lastRecord);
  const markStatus = useAppStore((s) => s.markStatus);
  const [copyState, setCopyState] = useState<'idle' | 'ok' | 'fail'>('idle');

  if (!lastRecord) {
    return (
      <div>
        <h1>אין טיוטה זמינה</h1>
        <Button onClick={() => goTo('home')}>חזרה למסך הבית</Button>
      </div>
    );
  }

  const draft = lastRecord.complaintDraft;

  const onSend = () => {
    const url = buildMailtoUrl(draft);
    markStatus('opened_in_mail_client');
    window.location.href = url;
  };

  const onCopy = async () => {
    const ok = await copyToClipboard(`${draft.subject}\n\n${draft.body}`);
    setCopyState(ok ? 'ok' : 'fail');
    if (ok) markStatus('copied');
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0 }}>תצוגה מקדימה</h1>
        <Button type="button" variant="ghost" onClick={() => goTo('compose')}>
          חזרה לעריכה
        </Button>
      </div>

      <p style={{ color: 'var(--text-muted)', margin: '8px 0 20px' }}>
        בדקו את התלונה ולחצו "שלח באימייל" כדי לפתוח את אפליקציית הדואר עם התוכן ממולא.
      </p>

      <ComplaintPreview draft={draft} />

      <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
        <Button onClick={onSend} size="large">
          שלח באימייל
        </Button>
        <Button variant="secondary" onClick={onCopy}>
          העתק טקסט
        </Button>
        <Button variant="ghost" onClick={() => goTo('home')}>
          סיים
        </Button>
      </div>

      {copyState === 'ok' && (
        <p style={{ color: 'var(--success)', marginTop: 12 }}>הטקסט הועתק.</p>
      )}
      {copyState === 'fail' && (
        <p style={{ color: 'var(--danger)', marginTop: 12 }}>
          לא ניתן להעתיק אוטומטית. סמנו את הטקסט והעתיקו ידנית.
        </p>
      )}
    </div>
  );
}
