import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { InputField } from '@/components/InputField';

export default function ShippingPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[--color-surface] pt-16 pb-32">
        <div className="max-w-3xl mx-auto px-6">
          
          <div className="flex items-center gap-4 mb-12 text-sm font-medium">
             <span className="text-[--color-primary]">Shipping</span>
             <span className="text-[--color-outline-variant]">&gt;</span>
             <span className="text-[--color-on-surface-variant]">Payment</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[--color-on-surface] mb-8">Shipping Information</h1>
          
          <div className="bg-[--color-surface-container-lowest] rounded-[32px] p-8 lg:p-12 shadow-[var(--shadow-ambient)]">
            <form className="flex flex-col gap-6">
               <div className="grid grid-cols-2 gap-6">
                 <InputField label="First Name" id="firstName" placeholder="Jane" />
                 <InputField label="Last Name" id="lastName" placeholder="Doe" />
               </div>
               <InputField label="Street Address" id="address" placeholder="123 Creator Way" />
               <div className="grid grid-cols-2 gap-6">
                 <InputField label="City" id="city" placeholder="San Francisco" />
                 <InputField label="Postal Code" id="zip" placeholder="94103" />
               </div>
               
               <div className="h-px w-full bg-[--color-outline-variant]/20 my-6" />
               
               <div className="flex justify-between items-center">
                 <Button href="/cart" variant="tertiary">Return to Cart</Button>
                 <Button href="/checkout/payment">Continue to Payment</Button>
               </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
