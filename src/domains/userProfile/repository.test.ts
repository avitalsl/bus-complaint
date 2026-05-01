import { beforeEach, describe, expect, it } from 'vitest';
import { userProfileRepository } from './repository';

describe('userProfileRepository', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns null when no profile is saved', () => {
    expect(userProfileRepository.load()).toBeNull();
  });

  it('saves and loads a profile (round trip)', () => {
    userProfileRepository.save({
      fullName: 'ישראל ישראלי',
      email: 'israel@example.com',
      phone: '050-1234567',
    });
    expect(userProfileRepository.load()).toEqual({
      fullName: 'ישראל ישראלי',
      email: 'israel@example.com',
      phone: '050-1234567',
    });
  });

  it('omits empty optional phone', () => {
    userProfileRepository.save({ fullName: 'דנה', email: 'dana@example.com', phone: '   ' });
    const loaded = userProfileRepository.load();
    expect(loaded?.phone).toBeUndefined();
  });

  it('does not throw on corrupt JSON', () => {
    localStorage.setItem('bus-complaint:userProfile:v1', '{not json');
    expect(() => userProfileRepository.load()).not.toThrow();
    expect(userProfileRepository.load()).toBeNull();
  });

  it('returns null when shape is invalid', () => {
    localStorage.setItem('bus-complaint:userProfile:v1', JSON.stringify({ foo: 'bar' }));
    expect(userProfileRepository.load()).toBeNull();
  });

  it('clear removes the saved profile', () => {
    userProfileRepository.save({ fullName: 'א', email: 'a@b.com' });
    userProfileRepository.clear();
    expect(userProfileRepository.load()).toBeNull();
  });
});
