"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.localeLabels = exports.LOCALES = exports.DEFAULT_LOCALE = void 0;
exports.isLocale = isLocale;
exports.resolveLocale = resolveLocale;
const shared_1 = require("@wareguruji/shared");
Object.defineProperty(exports, "DEFAULT_LOCALE", { enumerable: true, get: function () { return shared_1.DEFAULT_LOCALE; } });
Object.defineProperty(exports, "LOCALES", { enumerable: true, get: function () { return shared_1.LOCALES; } });
exports.localeLabels = {
    mr: 'मराठी',
    en: 'English',
    hi: 'हिंदी',
};
function isLocale(value) {
    return shared_1.LOCALES.includes(value);
}
function resolveLocale(value) {
    if (value && isLocale(value))
        return value;
    return shared_1.DEFAULT_LOCALE;
}
//# sourceMappingURL=index.js.map