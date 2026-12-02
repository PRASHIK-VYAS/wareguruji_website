import { setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/features/contact/contact-form';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="mx-auto max-w-3xl px-6 pb-20 pt-32">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-3 text-ink-600">+91 8668515224 · dattajiware@gmail.com</p>
      <p className="text-ink-600">At Post Jategaon Budruk, Tal. Shirur, Dist. Pune 412208</p>
      <div className="mt-8 overflow-hidden rounded-xl">
        <iframe
          title="Map"
          className="h-64 w-full border-0"
          loading="lazy"
          src="https://maps.google.com/maps?q=Jategaon%20Budruk%20Shirur%20Pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
        />
      </div>
      <div className="mt-8"><ContactForm /></div>
    </div>
  );
}
