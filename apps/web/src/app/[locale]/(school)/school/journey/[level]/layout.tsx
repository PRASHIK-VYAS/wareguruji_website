export function generateStaticParams() {
  return Array.from({ length: 12 }, (_, i) => ({ level: String(i + 1) }));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
