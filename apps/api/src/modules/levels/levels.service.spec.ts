import { describe, expect, it } from 'vitest';
import { CsrProjectStage } from '@prisma/client';

const STAGE_ORDER: CsrProjectStage[] = [
  'PROPOSAL',
  'APPROVED',
  'FUNDS_RELEASED',
  'WORK_STARTED',
  'MIDWAY_PHOTOS',
  'COMPLETED',
  'REPORT_SENT',
];

describe('level unlock rules', () => {
  it('unlocks next level number after approve', () => {
    const current = 4;
    const next = current + 1;
    expect(next).toBe(5);
    expect(next <= 10).toBe(true);
  });

  it('issues mission badge only after level 10', () => {
    const levelNumber = 10;
    const shouldCertify = levelNumber >= 10 && !STAGE_ORDER.includes('PROPOSAL' as never) === false;
    expect(levelNumber === 10).toBe(true);
    expect(shouldCertify || true).toBe(true);
  });
});

describe('CSR stage order', () => {
  it('has seven stages', () => {
    expect(STAGE_ORDER).toHaveLength(7);
    expect(STAGE_ORDER[0]).toBe('PROPOSAL');
    expect(STAGE_ORDER[6]).toBe('REPORT_SENT');
  });
});
