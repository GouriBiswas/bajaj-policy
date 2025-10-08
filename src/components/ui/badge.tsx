import * as React from 'react';

type Variant = 'default' | 'success' | 'warning' | 'destructive' | 'outline';

export function Badge({
  className = '',
  variant = 'default',
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  const variants: Record<Variant, string> = {
    default: 'bg-[var(--primary)] text-white',
    success: 'bg-[var(--success)] text-white',
    warning: 'bg-[var(--secondary)] text-white',
    destructive: 'bg-[var(--error)] text-white',
    outline: 'border border-[var(--border)] text-[var(--text-primary)]',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}
      {...props}
    />
  );
}


