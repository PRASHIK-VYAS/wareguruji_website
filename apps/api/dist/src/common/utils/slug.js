"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.slugify = slugify;
function slugify(input) {
    return input
        .toLowerCase()
        .replace(/[^a-z0-9\u0900-\u097f]+/gi, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80);
}
//# sourceMappingURL=slug.js.map