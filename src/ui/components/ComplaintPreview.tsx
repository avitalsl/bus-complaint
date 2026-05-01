import type { ComplaintDraft } from '../../domains/complaint/types';
import styles from './ComplaintPreview.module.css';

interface Props {
  draft: ComplaintDraft;
}

export function ComplaintPreview({ draft }: Props) {
  return (
    <div className={styles.preview}>
      <div className={styles.recipient} dir="ltr">
        אל: {draft.to}
      </div>
      <div className={styles.subject}>{draft.subject}</div>
      <pre className={styles.body}>{draft.body}</pre>
    </div>
  );
}
