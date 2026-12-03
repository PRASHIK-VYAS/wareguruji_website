"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ok = ok;
exports.fail = fail;
function ok(data, meta) {
    return { data, meta, error: null };
}
function fail(code, message, details) {
    return { data: null, error: { code, message, details } };
}
//# sourceMappingURL=envelope.js.map