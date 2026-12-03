export declare const configuration: () => {
    nodeEnv: string;
    port: number;
    databaseUrl: string | undefined;
    redisUrl: string;
    jwtSecret: string | undefined;
    jwtRefreshSecret: string | undefined;
    cookieDomain: string;
    corsOrigins: string[];
    s3: {
        endpoint: string | undefined;
        bucket: string;
        accessKey: string | undefined;
        secretKey: string | undefined;
        region: string;
        publicUrl: string | undefined;
    };
    smsProvider: string;
    whatsappProvider: string;
    emailProvider: string;
    emailFrom: string;
};
