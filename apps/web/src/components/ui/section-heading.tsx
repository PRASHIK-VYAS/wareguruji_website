import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  dark,
  className,
}: {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  description?: string;
  dark?: boolean;
  className?: string;
}) {
  let rendered = <>{title}</>;
  if (accentWord && title.includes(accentWord)) {
    const [before, after] = title.split(accentWord);
    rendered = (
      <>
        {before}
        <span className={dark ? 'text-saffron-300' : 'text-green-700'}>{accentWord}</span>
        {after}
      </>
    );
  } // accent words render village green on light / saffron on dark
  return (
    <div className={cn('max-w-3xl', className)}>
      {eyebrow ? (
        <p
          className={cn(
            'mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em]',
            dark ? 'text-cream-100/70' : 'text-ink-600',
          )}
        >
          <span aria-hidden className={cn('h-px w-6', dark ? 'bg-cream-100/40' : 'bg-ink-600/40')} />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          'font-heading text-3xl font-semibold tracking-tight md:text-[2.5rem] md:leading-[1.15]',
          dark ? 'text-white' : 'text-ink-900',
        )}
      >
        {rendered}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 max-w-xl text-sm leading-relaxed md:text-base',
            dark ? 'text-cream-100/70' : 'text-ink-600',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
