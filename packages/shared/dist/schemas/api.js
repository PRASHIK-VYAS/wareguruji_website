"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginationQuerySchema = void 0;
exports.ok = ok;
exports.fail = fail;
const zod_1 = require("zod");
exports.PaginationQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).default(20),
});
function ok(data, meta) {
    return { data, meta, error: null };
}
function fail(code, message, details) {
    return { data: null, error: { code, message, details } };
}
//# sourceMappingURL=api.js.map