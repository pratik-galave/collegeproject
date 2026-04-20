import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { FeatureChip } from '@/components/FeatureChip';
import { products } from '@/data/products';

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = products.find(p => p.id === id) || products[0];

  return (
    <>
      <Header />
      <main className="flex-1 bg-[--color-surface] pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
             {/* Left 1/3 - 2/3 asymmetric layout style mentioned in design */}
            <div className="lg:col-span-1 glass-effect rounded-[32px] p-12 aspect-[4/5] flex items-center justify-center border border-[--color-outline-variant]/20">
               <div className="w-full h-full bg-[--color-surface-container-lowest]/80 rounded-2xl shadow-[var(--shadow-ambient)] flex items-center justify-center text-[--color-on-surface-variant]">
                  Image: {product.name}
               </div>
            </div>

            <div className="lg:col-span-1 pt-8 flex flex-col gap-8">
              <div>
                <p className="text-sm font-semibold text-[--color-primary] tracking-widest uppercase mb-3">
                  {product.category}
                </p>
                <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-[--color-on-surface] leading-[1.1] mb-6">
                  {product.name}
                </h1>
                <div className="flex flex-wrap gap-3 mb-6">
                  {product.specs?.map((spec, i) => (
                    <FeatureChip key={i}>{spec}</FeatureChip>
                  ))}
                </div>
                <div className="text-3xl font-bold text-[--color-on-surface]">
                  ${product.price.toLocaleString()}
                </div>
              </div>

              <div className="h-px w-full bg-[--color-outline-variant]/20" />

              <div>
                 <h3 className="text-xl font-bold text-[--color-on-surface] mb-4">Overview</h3>
                 <p className="text-base text-[--color-on-surface-variant] leading-relaxed">
                   {product.description}
                   <br /><br />
                   Meticulously crafted with a minimalist philosophy. The {product.name} extends the boundaries of what is possible, bringing desktop-class performance into a radically thin enclosure.
                 </p>
              </div>
              
              <div className="flex gap-4 pt-4">
                 <Button className="w-full lg:w-auto" href="/cart">Add to Cart</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
