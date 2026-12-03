import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { NextIntlClientProvider } from 'next-intl';
import { AppProviders } from '@/providers/app-providers';
import { Shell } from '@/pages/shell';
import { HomePage } from '@/pages/home';
import { AboutPage, JalindarnagarPage } from '@/pages/story-route';
import GalleryPage from '@/app/[locale]/(public)/gallery/page';
import mr from '../messages/mr.json';
import en from '../messages/en.json';
import hi from '../messages/hi.json';
import '@/styles/globals.css';

const messages: Record<string, typeof mr> = { mr, en, hi };

function LocaleRoutes() {
  const { locale = 'mr' } = useParams();
  return (
    <NextIntlClientProvider locale={locale} messages={messages[locale] || mr}>
      <AppProviders>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="jalindarnagar" element={<JalindarnagarPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </AppProviders>
    </NextIntlClientProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/mr" replace />} />
        <Route path="/:locale/*" element={<LocaleRoutes />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
