import type { ComplaintDraft } from '../complaint/types';

export function buildMailtoUrl(draft: ComplaintDraft): string {
  const subject = encodeURIComponent(draft.subject);
  const body = encodeURIComponent(draft.body);
  return `mailto:${draft.to}?subject=${subject}&body=${body}`;
}
