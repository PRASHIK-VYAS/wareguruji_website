"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const env_service_1 = require("../../config/env.service");
const notifications_processor_1 = require("./notifications.processor");
const media_processor_1 = require("./media.processor");
const csr_reminder_processor_1 = require("./csr-reminder.processor");
let QueueModule = class QueueModule {
};
exports.QueueModule = QueueModule;
exports.QueueModule = QueueModule = __decorate([
    (0, common_1.Module)({
        imports: [
            bullmq_1.BullModule.forRootAsync({
                inject: [env_service_1.EnvService],
                useFactory: (env) => ({
                    connection: { url: env.redisUrl },
                }),
            }),
            bullmq_1.BullModule.registerQueue({ name: 'notifications' }, { name: 'media' }, { name: 'csr-reminders' }, { name: 'reports' }, { name: 'stats' }),
        ],
        providers: [notifications_processor_1.NotificationsProcessor, media_processor_1.MediaProcessor, csr_reminder_processor_1.CsrReminderProcessor],
        exports: [bullmq_1.BullModule],
    })
], QueueModule);
//# sourceMappingURL=queue.module.js.map