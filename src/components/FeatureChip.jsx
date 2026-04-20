import React from 'react';

export function FeatureChip({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[--color-secondary-fixed] text-[--color-on-secondary-fixed] text-xs font-semibold uppercase tracking-wider ${className}`}>
      {children}
    </span>
  );
}
