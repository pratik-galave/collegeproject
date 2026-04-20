import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { InputField } from '@/components/InputField';

export default function PaymentPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[--color-surface] pt-16 pb-32">
        <div className="max-w-3xl mx-auto px-6">
          
          <div className="flex items-center gap-4 mb-12 text-sm font-medium">
             <span className="text-[--color-on-surface-variant]">Shipping</span>
             <span className="text-[--color-outline-variant]">&gt;</span>
             <span className="text-[--color-primary]">Payment</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[--color-on-surface] mb-8">Payment Details</h1>
          
          <div className="bg-[--color-surface-container-lowest] rounded-[32px] p-8 lg:p-12 shadow-[var(--shadow-ambient)]">
            <form className="flex flex-col gap-6">
               <InputField label="Name on Card" id="cardName" placeholder="Jane Doe" />
               <InputField label="Card Number" id="cardNumber" placeholder="0000 0000 0000 0000" />
               <div className="grid grid-cols-2 gap-6">
                 <InputField label="Expiry Date" id="expiry" placeholder="MM/YY" />
                 <InputField label="CVC" id="cvc" placeholder="123" />
               </div>
               
               <div className="h-px w-full bg-[--color-outline-variant]/20 my-6" />
               
               <div className="flex justify-between items-center">
                 <Button href="/checkout/shipping" variant="tertiary">Back to Shipping</Button>
                 <Button href="/confirmation">Complete Order</Button>
               </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
