export interface SmsProvider {
    sendOtp(mobile: string, code: string): Promise<void>;
}
export declare class SmsService implements SmsProvider {
    private readonly logger;
    sendOtp(mobile: string, code: string): Promise<void>;
}
