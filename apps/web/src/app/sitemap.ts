import { MetadataRoute } from 'next';
import { env } from '@/config/env';

export const dynamic = 'force-static';

const locales = ['mr', 'en', 'hi'];
const paths = ['', '/about', '/jalindarnagar', '/wablewadi', '/vision-mission', '/pillars', '/schools', '/map', '/gallery', '/news', '/academy', '/partners', '/join', '/contact'];
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const path of paths) {
      entries.push({ url: `${env.siteUrl}/${locale}${path}`, lastModified: new Date(), alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${env.siteUrl}/${l}${path}`])) } });
    }
  }
  return entries;
}
