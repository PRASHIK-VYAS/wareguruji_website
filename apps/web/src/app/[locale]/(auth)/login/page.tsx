import { Suspense } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { AuthScreen } from '@/features/auth/auth-screen';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="relative min-h-[80vh] overflow-hidden px-6 pb-24 pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(224,137,30,0.16),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(37,98,63,0.14),transparent_40%)] bg-cream-50" />
      <div className="relative">
        <Suspense>
          <AuthScreen />
        </Suspense>
      </div>
    </div>
  );
}
