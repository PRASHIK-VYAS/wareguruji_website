import { z } from 'zod';
export declare const LocalizedTextSchema: z.ZodObject<{
    mr: z.ZodString;
    en: z.ZodOptional<z.ZodString>;
    hi: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    mr: string;
    en?: string | undefined;
    hi?: string | undefined;
}, {
    mr: string;
    en?: string | undefined;
    hi?: string | undefined;
}>;
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;
export declare function pickLocalized(text: LocalizedText | null | undefined, lang: 'mr' | 'en' | 'hi'): string;
//# sourceMappingURL=localized.d.ts.map