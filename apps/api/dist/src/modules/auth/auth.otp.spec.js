"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const crypto_1 = require("crypto");
const shared_1 = require("@wareguruji/shared");
function hash(value) {
    return (0, crypto_1.createHash)('sha256').update(value).digest('hex');
}
(0, vitest_1.describe)('OTP rules', () => {
    (0, vitest_1.it)('uses 6-digit dev code in development', () => {
        (0, vitest_1.expect)(shared_1.DEV_OTP_CODE).toHaveLength(6);
    });
    (0, vitest_1.it)('hashes OTP for storage comparison', () => {
        (0, vitest_1.expect)(hash('123456')).toBe(hash(shared_1.DEV_OTP_CODE));
        (0, vitest_1.expect)(hash('000000')).not.toBe(hash(shared_1.DEV_OTP_CODE));
    });
    (0, vitest_1.it)('enforces attempt and TTL constants', () => {
        (0, vitest_1.expect)(shared_1.OTP_MAX_ATTEMPTS).toBe(5);
        (0, vitest_1.expect)(shared_1.OTP_TTL_SECONDS).toBe(300);
    });
});
//# sourceMappingURL=auth.otp.spec.js.map