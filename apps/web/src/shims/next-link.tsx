import { Link as RouterLink } from 'react-router-dom';
import type { ReactNode } from 'react';

export default function Link({
  href,
  children,
  className,
  ...rest
}: {
  href: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <RouterLink to={href || '/'} className={className} {...rest}>
      {children}
    </RouterLink>
  );
}
