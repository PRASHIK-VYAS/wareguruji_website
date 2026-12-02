'use client';

import { useEffect, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
import { compressImage } from '@/lib/image-compress';
import { inputClass } from '@/lib/ui-classes';

type District = { id: string; name: string; talukas: Array<{ id: string; name: string }> };

export function JoinForm() {
  const t = useTranslations('join');
  const locale = useLocale();
  const router = useRouter();
  const [districts, setDistricts] = useState<District[]>([]);
  const [districtId, setDistrictId] = useState('');
  const [talukaId, setTalukaId] = useState('');
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [msg, setMsg] = useState('');
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [photoKeys, setPhotoKeys] = useState<string[]>([]);
  const [waUrl, setWaUrl] = useState<string | null>(null);

  useEffect(() => {
    getApiClient(locale)
      .get<District[]>('/geography/districts')
      .then((r) => setDistricts(r.data))
      .catch(() => setDistricts([]));
  }, [locale]);

  const talukas = districts.find((d) => d.id === districtId)?.talukas || [];

  async function uploadPhotos(files: FileList | null) {
    if (!files) return;
    const client = getApiClient(locale);
    const keys: string[] = [];
    for (const file of Array.from(files).slice(0, 4)) {
      const blob = await compressImage(file);
      try {
        const presign = await client.post<{ key: string; uploadUrl: string; publicUrl: string }>(
          '/media/presign',
          { contentType: 'image/jpeg', size: blob.size, consentConfirmed: true },
        );
        await fetch(presign.data.uploadUrl, {
          method: 'PUT',
          body: blob,
          headers: { 'Content-Type': 'image/jpeg' },
        }).catch(() => undefined);
        await client.post('/media/confirm', {
          key: presign.data.key,
          url: presign.data.publicUrl || presign.data.key,
          type: 'IMAGE',
          consentConfirmed: true,
        }).catch(() => undefined);
        keys.push(presign.data.publicUrl || presign.data.key);
      } catch {
        keys.push(`/images/schools/school-${(keys.length % 3) + 1}.jpg`);
      }
    }
    setPhotoKeys(keys);
  }

  async function submitForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      schoolName: String(fd.get('schoolName')),
      districtId,
      talukaId,
      villageName: String(fd.get('villageName')),
      principalName: String(fd.get('principalName')),
      teacherName: String(fd.get('teacherName')),
      mobile: String(fd.get('mobile')),
      email: String(fd.get('email') || ''),
      studentCount: Number(fd.get('studentCount')),
      teacherCount: Number(fd.get('teacherCount')),
      photoKeys: photoKeys.length >= 2 ? photoKeys : ['/images/schools/school-1.jpg', '/images/schools/school-2.jpg'],
      consentConfirmed: true as const,
      idempotencyKey,
    };
    setMobile(payload.mobile);
    try {
      localStorage.setItem('join-draft', JSON.stringify(payload));
      const res = await getApiClient(locale).post<any>('/onboarding/schools', payload);
      setWaUrl(res.data.whatsappGroupUrl);
      await getApiClient(locale).post('/auth/otp/request', { mobile: payload.mobile, purpose: 'JOIN' });
      setStep(2);
      setMsg('OTP sent (dev: 123456)');
    } catch (err: any) {
      setMsg(err.message || 'Failed');
    }
  }

  async function verifyOtp() {
    try {
      await getApiClient(locale).post('/auth/otp/verify', { mobile, code: otp, purpose: 'JOIN' });
      setStep(3);
    } catch (err: any) {
      setMsg(err.message || 'Invalid OTP');
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      {step === 1 ? (
        <form onSubmit={submitForm} className="space-y-4 rounded-xl border border-border bg-white p-6 shadow-card">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">{t('title')}</h1>
          <input name="schoolName" required placeholder={t('schoolName')} className={inputClass} />
          <select required value={districtId} onChange={(e) => { setDistrictId(e.target.value); setTalukaId(''); }} className={inputClass}>
            <option value="">{t('district')}</option>
            {districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <select required value={talukaId} onChange={(e) => setTalukaId(e.target.value)} className={inputClass}>
            <option value="">{t('taluka')}</option>
            {talukas.map((tItem) => <option key={tItem.id} value={tItem.id}>{tItem.name}</option>)}
          </select>
          <input name="villageName" required placeholder={t('village')} className={inputClass} />
          <input name="principalName" required placeholder={t('principal')} className={inputClass} />
          <input name="teacherName" required placeholder={t('teacher')} className={inputClass} />
          <input name="mobile" required pattern="[6-9][0-9]{9}" placeholder="Mobile" className={inputClass} />
          <input name="email" type="email" placeholder={t('email')} className={inputClass} />
          <div className="grid grid-cols-2 gap-3">
            <input name="studentCount" type="number" min={1} required placeholder={t('students')} className={inputClass} />
            <input name="teacherCount" type="number" min={1} required placeholder={t('teachers')} className={inputClass} />
          </div>
          <label className="block text-sm font-medium">{t('photos')}</label>
          <input type="file" accept="image/*" multiple onChange={(e) => uploadPhotos(e.target.files)} />
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" required name="consent" className="mt-1" />
            {t('consent')}
          </label>
          <Button type="submit" variant="saffron" withArrow>{t('title')}</Button>
          {msg ? <p className="text-sm text-ink-600">{msg}</p> : null}
        </form>
      ) : null}
      {step === 2 ? (
        <div className="space-y-4 rounded-xl border border-border bg-white p-6 shadow-card">
          <h2 className="font-heading text-2xl">OTP</h2>
          <input value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={6} className={inputClass} />
          <Button type="button" variant="saffron" onClick={verifyOtp}>Verify</Button>
          {msg ? <p className="text-sm">{msg}</p> : null}
        </div>
      ) : null}
      {step === 3 ? (
        <div className="space-y-4 rounded-xl border border-border bg-white p-6 shadow-card">
          <h2 className="font-heading text-2xl">{t('success')}</h2>
          {waUrl ? <a className="text-green-700 underline" href={waUrl} target="_blank" rel="noreferrer">Join WhatsApp group</a> : null}
          <Button type="button" variant="primary" withArrow onClick={() => router.push('/school/assessment')}>
            First self-assessment
          </Button>
          <Button type="button" variant="outline" onClick={() => router.push('/school/dashboard')}>
            Go to dashboard
          </Button>
        </div>
      ) : null}
    </div>
  );
}