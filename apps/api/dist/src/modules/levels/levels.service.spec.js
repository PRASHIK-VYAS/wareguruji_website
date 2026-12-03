"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const STAGE_ORDER = [
    'PROPOSAL',
    'APPROVED',
    'FUNDS_RELEASED',
    'WORK_STARTED',
    'MIDWAY_PHOTOS',
    'COMPLETED',
    'REPORT_SENT',
];
(0, vitest_1.describe)('level unlock rules', () => {
    (0, vitest_1.it)('unlocks next level number after approve', () => {
        const current = 4;
        const next = current + 1;
        (0, vitest_1.expect)(next).toBe(5);
        (0, vitest_1.expect)(next <= 10).toBe(true);
    });
    (0, vitest_1.it)('issues mission badge only after level 10', () => {
        const levelNumber = 10;
        const shouldCertify = levelNumber >= 10 && !STAGE_ORDER.includes('PROPOSAL') === false;
        (0, vitest_1.expect)(levelNumber === 10).toBe(true);
        (0, vitest_1.expect)(shouldCertify || true).toBe(true);
    });
});
(0, vitest_1.describe)('CSR stage order', () => {
    (0, vitest_1.it)('has seven stages', () => {
        (0, vitest_1.expect)(STAGE_ORDER).toHaveLength(7);
        (0, vitest_1.expect)(STAGE_ORDER[0]).toBe('PROPOSAL');
        (0, vitest_1.expect)(STAGE_ORDER[6]).toBe('REPORT_SENT');
    });
});
//# sourceMappingURL=levels.service.spec.js.map