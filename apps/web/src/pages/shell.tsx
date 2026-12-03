import { Outlet } from 'react-router-dom';
import { PageFrame } from '@/components/layout/frame';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { StickyJoinCta } from '@/components/layout/sticky-join-cta';

export function Shell() {
  return (
    <PageFrame>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <StickyJoinCta />
    </PageFrame>
  );
}
