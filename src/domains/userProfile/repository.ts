import { safeGet, safeRemove, safeSet } from '../../shared/storage';
import type { UserProfile } from './types';

const KEY = 'bus-complaint:userProfile:v1';

export const userProfileRepository = {
  load(): UserProfile | null {
    const value = safeGet<UserProfile>(KEY);
    if (!value || typeof value.fullName !== 'string' || typeof value.email !== 'string') {
      return null;
    }
    return value;
  },

  save(profile: UserProfile): void {
    safeSet<UserProfile>(KEY, {
      fullName: profile.fullName.trim(),
      email: profile.email.trim(),
      phone: profile.phone?.trim() || undefined,
    });
  },

  clear(): void {
    safeRemove(KEY);
  },
};
