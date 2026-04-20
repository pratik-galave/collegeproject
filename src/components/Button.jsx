import React from 'react';
import Link from 'next/link';

export function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  href,
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200';
  
  const variants = {
    primary: 'bg-gradient-to-br from-[--color-primary] to-[--color-primary-container] text-white rounded-[12px] px-6 py-3 hover:shadow-[0_0_20px_var(--color-primary-container)] hover:brightness-110 active:scale-95',
    secondary: 'bg-transparent text-[--color-primary] rounded-[12px] px-6 py-3 hover:bg-[--color-surface-container-high] active:scale-95',
    tertiary: 'bg-transparent text-[--color-on-surface-variant] underline text-sm hover:text-[--color-on-surface]',
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
