import React from 'react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-[--color-outline-variant]/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-[--color-on-surface]">
          TechNexus
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/catalog" className="text-sm font-medium text-[--color-on-surface-variant] hover:text-[--color-on-surface] transition-colors">Catalog</Link>
          <Link href="/cart" className="text-sm font-medium text-[--color-on-surface-variant] hover:text-[--color-on-surface] transition-colors">Cart</Link>
        </nav>
        
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-[--color-on-surface-variant] hover:text-[--color-on-surface] transition-colors">Log In</Link>
          <Link href="/signup" className="text-sm font-medium bg-[--color-surface-container-high] px-4 py-2 rounded-full hover:bg-[--color-surface-container-low] hover:shadow-sm transition-all duration-200">
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
