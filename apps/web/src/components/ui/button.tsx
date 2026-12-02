import * as React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: 'primary' | 'saffron' | 'ghost' | 'outline' | 'dark';
  withArrow?: boolean;
  href?: string;
};

const variants: Record<NonNullable<Props['variant']>, string> = {
  primary: 'bg-green-700 text-white shadow-card hover:bg-green-900',
  saffron: 'bg-saffron-500 text-white shadow-card hover:bg-green-900',
  ghost: 'bg-transparent text-ink-900 hover:bg-green-50',
  outline: 'border border-border bg-white text-ink-900 shadow-sm hover:border-green-700/40 hover:bg-cream-50',
  dark: 'bg-ink-900 text-white shadow-card hover:bg-green-700',
};

export function Button({
  className,
  asChild,
  variant = 'primary',
  withArrow,
  children,
  ...props
}: Props) {
  const classes = cn(
    'inline-flex items-center gap-2 rounded-pill px-5 py-2.5 text-[13px] font-semibold tracking-tight transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 disabled:opacity-50',
    variants[variant],
    className,
  );

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      className: cn(classes, (children as React.ReactElement<any>).props.className),
      children: (
        <>
          <span>{(children as React.ReactElement<any>).props.children}</span>
          {withArrow ? (
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
              <ArrowRight className="h-4 w-4" />
            </span>
          ) : null}
        </>
      ),
    });
  }

  return (
    <button className={classes} {...props}>
      <span>{children}</span>
      {withArrow ? (
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
          <ArrowRight className="h-4 w-4" />
        </span>
      ) : null}
    </button>
  );
}
