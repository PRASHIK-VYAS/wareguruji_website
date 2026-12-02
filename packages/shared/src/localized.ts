import { z } from 'zod';

export const LocalizedTextSchema = z.object({
  mr: z.string().min(1),
  en: z.string().optional(),
  hi: z.string().optional(),
});

export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export function pickLocalized(
  text: LocalizedText | null | undefined,
  lang: 'mr' | 'en' | 'hi',
): string {
  if (!text) return '';
  return text[lang] || text.mr || text.en || text.hi || '';
}
