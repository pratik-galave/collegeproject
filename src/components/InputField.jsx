import React from 'react';

export function InputField({ 
  label, 
  id, 
  type = 'text', 
  error,
  className = '',
  ...props 
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-[--color-on-surface]">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`
          w-full px-4 py-3 rounded-xl
          bg-[--color-surface-container-high] text-[--color-on-surface]
          transition-all duration-200 outline-none
          placeholder-[--color-on-surface-variant]
          focus:bg-[--color-surface-container-lowest] 
          focus:ring-2 focus:ring-[--color-primary]/20 text-base
          ${error ? 'ring-2 ring-[--color-error] focus:ring-[--color-error]/50' : ''}
        `}
        {...props}
      />
      {error && (
        <p className="text-sm text-[--color-error]">{error}</p>
      )}
    </div>
  );
}
