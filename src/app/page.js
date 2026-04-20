import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[--color-surface] pt-24 pb-32">
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[--color-primary]/5 to-transparent pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col items-start gap-8">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-[--color-on-surface] leading-[1.1]">
                Masterful <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[--color-primary] to-[--color-primary-container]">Engineering</span>
              </h1>
              <p className="text-lg text-[--color-on-surface-variant] max-w-md leading-relaxed">
                Experience the pinnacle of consumer technology. Elevate your workflow with precision-crafted tools built for the digital curator.
              </p>
              <div className="flex gap-4">
                <Button href="/catalog" variant="primary">Shop All Devices</Button>
                <Button href="#featured" variant="secondary">View Featured</Button>
              </div>
            </div>
            
            <div className="lg:col-span-7 relative">
              <div className="aspect-[4/3] w-full bg-[--color-surface-container-low] rounded-3xl overflow-hidden glass-effect border border-[--color-outline-variant]/20 flex items-center justify-center p-12">
                 {/* Visual placeholder for Hero Image */}
                 <div className="w-full h-full bg-[--color-surface-container-lowest]/80 rounded-2xl shadow-[var(--shadow-ambient)] flex items-center justify-center text-[--color-on-surface-variant]">
                    Hero Product Imagery
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section id="featured" className="py-32 bg-[--color-surface-container-lowest]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-16">
              <h2 className="text-4xl font-bold tracking-tight text-[--color-on-surface]">
                Curated Selection
              </h2>
              <Button href="/catalog" variant="tertiary">View Catalog</Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
