import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { products } from '@/data/products';

export default function CartPage() {
  const cartItems = [products[0], products[1]];
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <>
      <Header />
      <main className="flex-1 bg-[--color-surface] pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold tracking-tight text-[--color-on-surface] mb-12">Shopping Cart</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Cart Items List */}
            <div className="lg:col-span-8 flex flex-col gap-8">
               {cartItems.map((item, i) => (
                 <div key={i} className="flex gap-6 bg-[--color-surface-container-lowest] p-6 rounded-[24px] items-center">
                    <div className="w-24 h-24 bg-[--color-surface-container-low] rounded-xl flex items-center justify-center text-[--color-on-surface-variant]">
                       Img
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[--color-on-surface]">{item.name}</h3>
                      <p className="text-sm text-[--color-on-surface-variant]">{item.category}</p>
                    </div>
                    <div className="text-xl font-bold text-[--color-on-surface]">
                      ${item.price.toLocaleString()}
                    </div>
                 </div>
               ))}
               <div className="pt-4">
                  <Button variant="tertiary" href="/catalog">Continue Shopping</Button>
               </div>
            </div>
            
            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="bg-[--color-surface-container-lowest] rounded-[32px] p-8 sticky top-28">
                 <h2 className="text-2xl font-bold text-[--color-on-surface] mb-8">Order Summary</h2>
                 
                 <div className="flex flex-col gap-4 mb-8">
                   <div className="flex justify-between text-[--color-on-surface-variant]">
                     <span>Subtotal</span>
                     <span>${subtotal.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between text-[--color-on-surface-variant]">
                     <span>Shipping</span>
                     <span>Calculated at checkout</span>
                   </div>
                 </div>
                 
                 <div className="h-px w-full bg-[--color-outline-variant]/30 mb-8" />
                 
                 <div className="flex justify-between text-xl font-bold text-[--color-on-surface] mb-8">
                   <span>Total</span>
                   <span>${subtotal.toLocaleString()}</span>
                 </div>
                 
                 <Button href="/checkout/shipping" className="w-full">Proceed to Checkout</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
