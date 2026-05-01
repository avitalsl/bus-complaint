import { describe, expect, it } from 'vitest';
import { buildMailtoUrl } from './mailto';

describe('buildMailtoUrl', () => {
  it('starts with mailto: and the recipient', () => {
    const url = buildMailtoUrl({ to: 'a@b.com', subject: 'hi', body: 'there' });
    expect(url.startsWith('mailto:a@b.com?')).toBe(true);
  });

  it('round-trips Hebrew subject and body via decodeURIComponent', () => {
    const subject = 'תלונה: קו 285 | תחנה 21540';
    const body = 'שלום,\nזוהי תלונה.\nתודה.';
    const url = buildMailtoUrl({ to: 'x@y.com', subject, body });

    const match = url.match(/^mailto:[^?]+\?subject=([^&]+)&body=(.+)$/);
    expect(match).not.toBeNull();
    expect(decodeURIComponent(match![1])).toBe(subject);
    expect(decodeURIComponent(match![2])).toBe(body);
  });

  it('encodes characters that mailto needs escaped', () => {
    const url = buildMailtoUrl({
      to: 'x@y.com',
      subject: 'a&b c',
      body: 'line1\nline2',
    });
    expect(url).toContain('a%26b%20c');
    expect(url).toContain('line1%0Aline2');
  });
});
