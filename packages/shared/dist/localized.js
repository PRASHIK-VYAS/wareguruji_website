"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalizedTextSchema = void 0;
exports.pickLocalized = pickLocalized;
const zod_1 = require("zod");
exports.LocalizedTextSchema = zod_1.z.object({
    mr: zod_1.z.string().min(1),
    en: zod_1.z.string().optional(),
    hi: zod_1.z.string().optional(),
});
function pickLocalized(text, lang) {
    if (!text)
        return '';
    return text[lang] || text.mr || text.en || text.hi || '';
}
//# sourceMappingURL=localized.js.map