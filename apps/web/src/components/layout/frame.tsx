export function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-50">
      <div className="mx-auto min-h-screen bg-cream-50">{children}</div>
    </div>
  );
}
