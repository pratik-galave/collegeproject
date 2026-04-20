import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';

export default function ConfirmationPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[--color-surface] flex items-center justify-center py-32 px-6">
        <div className="max-w-2xl w-full">
          <div className="bg-[--color-surface-container-lowest] rounded-[32px] p-12 text-center shadow-[var(--shadow-ambient)]">
            <div className="w-20 h-20 bg-[--color-primary-container] text-[--color-primary] rounded-full flex items-center justify-center mx-auto mb-8">
               <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
               </svg>
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-[--color-on-surface] mb-4">Order Confirmed</h1>
            <p className="text-lg text-[--color-on-surface-variant] mb-8">
              Thank you for choosing TechNexus. Your order #TX-9824 is currently being processed by our automated systems.
            </p>
            
            <div className="flex justify-center">
               <Button href="/catalog" variant="primary">Return to Catalog</Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
