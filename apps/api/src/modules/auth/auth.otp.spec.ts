import { describe, expect, it } from 'vitest';
import { createHash } from 'crypto';
import { DEV_OTP_CODE, OTP_MAX_ATTEMPTS, OTP_TTL_SECONDS } from '@wareguruji/shared';

function hash(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

describe('OTP rules', () => {
  it('uses 6-digit dev code in development', () => {
    expect(DEV_OTP_CODE).toHaveLength(6);
  });

  it('hashes OTP for storage comparison', () => {
    expect(hash('123456')).toBe(hash(DEV_OTP_CODE));
    expect(hash('000000')).not.toBe(hash(DEV_OTP_CODE));
  });

  it('enforces attempt and TTL constants', () => {
    expect(OTP_MAX_ATTEMPTS).toBe(5);
    expect(OTP_TTL_SECONDS).toBe(300);
  });
});
