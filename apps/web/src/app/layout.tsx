import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'wareguruji.com · मिशन रयतेची शाळा',
  description: 'Mission Raytechi Shala — any Maharashtra school can join and grow through 10 levels.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
