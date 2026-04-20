import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';

export default function CatalogPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[--color-surface] pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tighter text-[--color-on-surface] mb-6">
              Engineering Catalog
            </h1>
            <p className="text-lg text-[--color-on-surface-variant] max-w-2xl">
              Explore our comprehensive range of high-end consumer technology, curated for precision and performance.
            </p>
          </div>
          
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
