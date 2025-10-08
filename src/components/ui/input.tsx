import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className = '', ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={`h-10 w-full rounded-md border border-[var(--border)] bg-white px-3 py-2 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${className}`}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export default Input;


