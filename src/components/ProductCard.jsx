import React from 'react';
import Link from 'next/link';

export function ProductCard({ id, name, description, price, imageUrl }) {
  // Simulating the "no-line" rule by using nested background color shifts
  return (
    <Link href={`/product/${id}`} className="group block">
      <div className="bg-[--color-surface-container-lowest] rounded-2xl p-4 md:p-6 transition-all duration-300 hover:shadow-[var(--shadow-ambient)] h-full flex flex-col justify-between">
        <div className="aspect-square relative w-full mb-6 bg-[--color-surface] rounded-xl overflow-hidden flex items-center justify-center">
          {/* Mocking a transparent tech product image */}
          {imageUrl ? (
            <img src={imageUrl} alt={name} className="object-contain w-3/4 h-3/4 group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[--color-primary]/10 flex items-center justify-center">
              <span className="text-[--color-primary] text-xs font-bold">Image</span>
            </div>
          )}
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-[--color-on-surface] mb-2 line-clamp-1">{name}</h3>
          <p className="text-sm text-[--color-on-surface-variant] mb-4 line-clamp-2">{description}</p>
          <div className="text-lg font-bold text-[--color-primary]">
            ${price.toLocaleString()}
          </div>
        </div>
      </div>
    </Link>
  );
}
