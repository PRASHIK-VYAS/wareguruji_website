import { setRequestLocale } from 'next-intl/server';
import { JoinForm } from '@/features/join-flow/join-form';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="px-6 pb-24 pt-32">
      <JoinForm />
    </div>
  );
}
