"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var CsrReminderProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CsrReminderProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
let CsrReminderProcessor = CsrReminderProcessor_1 = class CsrReminderProcessor extends bullmq_1.WorkerHost {
    logger = new common_1.Logger(CsrReminderProcessor_1.name);
    async process(job) {
        this.logger.log(`CSR reminder job ${job.name}: ${JSON.stringify(job.data)}`);
    }
};
exports.CsrReminderProcessor = CsrReminderProcessor;
exports.CsrReminderProcessor = CsrReminderProcessor = CsrReminderProcessor_1 = __decorate([
    (0, bullmq_1.Processor)('csr-reminders')
], CsrReminderProcessor);
//# sourceMappingURL=csr-reminder.processor.js.map