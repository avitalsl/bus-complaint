import { useAppStore } from '../../store/useAppStore';
import { Button } from '../components/Button';

export function HomeScreen() {
  const goTo = useAppStore((s) => s.goTo);
  const resetIncident = useAppStore((s) => s.resetIncident);

  return (
    <div>
      <h1>תלונות אוטובוס</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        תלונה מהירה על קווי תנופה באזור שומרון. נדרשות פחות מ-10 שניות לשליחה.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 360 }}>
        <Button
          size="large"
          block
          onClick={() => {
            resetIncident();
            goTo('compose');
          }}
        >
          תלונה חדשה
        </Button>
        <Button variant="secondary" block onClick={() => goTo('history')}>
          היסטוריית תלונות
        </Button>
      </div>
    </div>
  );
}
